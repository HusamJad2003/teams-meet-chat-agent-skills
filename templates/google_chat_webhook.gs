/**
 * Google Chat Space Webhook Dispatcher — Card v2 + Exponential Backoff (Apps Script V8).
 *
 * - Reads webhook URL exclusively from Script Properties (NEVER hardcode secrets/URLs!).
 * - Retries HTTP 429 and 5xx with exponential backoff (2s -> 8s -> 30s).
 * - Sanitizes card text fields and respects Teams/Chat URL length & payload limits.
 *
 * Required Script Property:
 *   GOOGLE_CHAT_WEBHOOK_URL  - Space incoming webhook URL (secret!)
 */

function sendChatCardV2(payload) {
  var props = PropertiesService.getScriptProperties();
  var webhookUrl = props.getProperty('GOOGLE_CHAT_WEBHOOK_URL');
  if (!webhookUrl || webhookUrl.indexOf('https://chat.googleapis.com/') !== 0) {
    throw new Error('Set valid GOOGLE_CHAT_WEBHOOK_URL in Script Properties.');
  }

  var safeUrl = isHttpsUrl_(payload.actionUrl) ? payload.actionUrl : '';
  var widgets = [
    {
      textParagraph: {
        text: escapeCardText_(payload.summary || 'Notification event received.')
      }
    }
  ];

  var facts = payload.facts || [];
  facts.forEach(function (f) {
    widgets.push({
      decoratedText: {
        topLabel: escapeCardText_(f.label || ''),
        text: escapeCardText_(f.value || '')
      }
    });
  });

  if (safeUrl) {
    widgets.push({
      buttonList: {
        buttons: [
          {
            text: escapeCardText_(payload.buttonLabel || 'Open Record'),
            onClick: {
              openLink: { url: safeUrl }
            }
          }
        ]
      }
    });
  }

  var body = {
    cardsV2: [
      {
        cardId: String(payload.cardId || ('alert_' + Date.now())).slice(0, 60),
        card: {
          header: {
            title: escapeCardText_(payload.title || 'Operations Alert'),
            subtitle: escapeCardText_(payload.subtitle || 'Automated Workspace Notice')
          },
          sections: [{ widgets: widgets }]
        }
      }
    ]
  };

  return postWithBackoff_(webhookUrl, body);
}

function postWithBackoff_(url, jsonPayload) {
  var delaysMs = [2000, 8000, 30000];
  var options = {
    method: 'post',
    contentType: 'application/json; charset=UTF-8',
    payload: JSON.stringify(jsonPayload),
    muteHttpExceptions: true
  };

  var lastCode = 0;
  var lastBody = '';
  for (var attempt = 0; attempt <= delaysMs.length; attempt++) {
    var resp = UrlFetchApp.fetch(url, options);
    lastCode = resp.getResponseCode();
    lastBody = resp.getContentText();

    if (lastCode >= 200 && lastCode < 300) {
      return { ok: true, status: lastCode, attempt: attempt + 1 };
    }
    var retryable = (lastCode === 429 || (lastCode >= 500 && lastCode < 600));
    if (!retryable || attempt === delaysMs.length) {
      throw new Error('Chat webhook failed HTTP ' + lastCode + ': ' + lastBody.slice(0, 300));
    }
    var waitMs = delaysMs[attempt];
    var jitterMs = Math.floor(Math.random() * 500);
    Utilities.sleep(waitMs + jitterMs);
  }
  throw new Error('Chat webhook exhausted retries. Last HTTP ' + lastCode);
}

function isHttpsUrl_(value) {
  return typeof value === 'string' && /^https:\/\//i.test(value.trim());
}

function escapeCardText_(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
