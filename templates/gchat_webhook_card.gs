/**
 * Google Chat Card v2 Webhook Sender — v2.1.0 Branded 15-Second Decision Card (Apps Script V8)
 *
 * Security & Reliability Guarantees:
 * - Reads webhook URL exclusively from PropertiesService.getScriptProperties()
 *   (key: GOOGLE_CHAT_WEBHOOK_URL). Zero hardcoded URLs or tokens.
 * - Optional brand logo URL read from cfg.imageUrl OR Script Property BRAND_LOGO_URL
 *   (validated as https:// before embedding in header.imageUrl).
 * - Formats severity badge (critical/attention, warning, good, accent/info) using
 *   accessible text labels + safe Google Chat HTML subset (<font color>, <b>).
 * - 15-second decision layout: Action Needed + SLA/Impact + compact decoratedText facts + CTA.
 * - Supports deterministic threadKey grouping via REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD.
 * - Retries HTTP 429 and 5xx with jittered exponential backoff (2s -> 8s -> 30s).
 *   Fails fast on non-retryable 4xx errors (400/401/403/404).
 *
 * Script Properties:
 *   GOOGLE_CHAT_WEBHOOK_URL  - Required: Space incoming webhook URL (secret!)
 *   BRAND_LOGO_URL           - Optional: https:// logo URL for card header
 *   BRAND_NAME               - Optional: Default sender/brand prefix
 */

var SEVERITY_GRAMMAR_ = {
  critical: { label: 'CRITICAL', color: '#B91C1C', style: 'attention' },
  attention: { label: 'ATTENTION', color: '#B91C1C', style: 'attention' },
  warning: { label: 'WARNING', color: '#B45309', style: 'warning' },
  good: { label: 'RESOLVED', color: '#15803D', style: 'good' },
  accent: { label: 'ACTION', color: '#1D4ED8', style: 'accent' },
  info: { label: 'INFO', color: '#1D4ED8', style: 'accent' }
};

function sendGChatCardV2(options) {
  var cfg = options || {};
  var props = PropertiesService.getScriptProperties();
  var baseWebhookUrl = String(props.getProperty('GOOGLE_CHAT_WEBHOOK_URL') || '').trim();

  if (!baseWebhookUrl || baseWebhookUrl.indexOf('https://chat.googleapis.com/') !== 0) {
    throw new Error('Missing or invalid GOOGLE_CHAT_WEBHOOK_URL in Script Properties.');
  }

  var brandLogoProp = String(props.getProperty('BRAND_LOGO_URL') || '').trim();
  var brandName = String(cfg.brandName || props.getProperty('BRAND_NAME') || 'Workspace').trim();
  var sevKey = String(cfg.severity || 'info').trim().toLowerCase();
  var sev = SEVERITY_GRAMMAR_[sevKey] || SEVERITY_GRAMMAR_.info;

  var targetUrl = appendThreadReplyOption_(baseWebhookUrl, cfg.threadKey);
  var widgets = [];

  // 15-Second Decision Summary Block (Action + SLA + Severity Badge)
  var badgeLine = '<b><font color="' + sev.color + '">[' + sev.label + ']</font></b> ' +
    escapeHtmlSubset_(cfg.actionRequired || cfg.summary || 'Review and confirm next step.');
  var metaParts = [];
  if (cfg.sla) {
    metaParts.push('SLA: ' + escapeHtmlSubset_(cfg.sla));
  }
  if (cfg.owner) {
    metaParts.push('Owner: ' + escapeHtmlSubset_(cfg.owner));
  }
  if (cfg.archiveTarget) {
    metaParts.push('Archive: ' + escapeHtmlSubset_(cfg.archiveTarget));
  }
  widgets.push({
    decoratedText: {
      topLabel: escapeHtmlSubset_('15-Second Action Summary · ' + brandName),
      text: badgeLine,
      bottomLabel: metaParts.join(' · '),
      wrapText: true
    }
  });

  if (cfg.summary && cfg.actionRequired) {
    widgets.push({
      textParagraph: {
        text: escapeHtmlSubset_(cfg.summary)
      }
    });
  }

  var items = Array.isArray(cfg.facts) ? cfg.facts : [];
  for (var i = 0; i < items.length; i++) {
    widgets.push({
      decoratedText: {
        topLabel: escapeHtmlSubset_(items[i].label || ''),
        text: escapeHtmlSubset_(items[i].value || ''),
        wrapText: true
      }
    });
  }

  if (cfg.actionUrl && isValidHttpsUrl_(cfg.actionUrl)) {
    var buttons = [
      {
        text: escapeHtmlSubset_(cfg.buttonLabel || 'Open Record'),
        onClick: {
          openLink: {
            url: cfg.actionUrl.trim()
          }
        }
      }
    ];
    if (cfg.secondaryUrl && isValidHttpsUrl_(cfg.secondaryUrl)) {
      buttons.push({
        text: escapeHtmlSubset_(cfg.secondaryLabel || 'Runbook / Archive'),
        onClick: {
          openLink: {
            url: cfg.secondaryUrl.trim()
          }
        }
      });
    }
    widgets.push({
      buttonList: { buttons: buttons }
    });
  }

  var cardId = String(cfg.cardId || ('card_' + Date.now())).slice(0, 60);
  var header = {
    title: escapeHtmlSubset_(cfg.title || 'Workspace Decision Alert'),
    subtitle: escapeHtmlSubset_(cfg.subtitle || (brandName + ' · ' + sev.label))
  };

  var logoCandidate = String(cfg.imageUrl || brandLogoProp || '').trim();
  if (logoCandidate && isValidHttpsUrl_(logoCandidate)) {
    header.imageUrl = logoCandidate;
    header.imageType = cfg.imageType === 'SQUARE' ? 'SQUARE' : 'CIRCLE';
  }

  var payload = {
    cardsV2: [
      {
        cardId: cardId,
        card: {
          header: header,
          sections: [{ widgets: widgets }]
        }
      }
    ]
  };

  if (cfg.threadKey) {
    payload.thread = {
      threadKey: String(cfg.threadKey).trim().slice(0, 128)
    };
  }

  var serialized = JSON.stringify(payload);
  if (serialized.length > 32000) {
    throw new Error('Google Chat Card v2 payload exceeds 32 KB practical limit (' + serialized.length + ' bytes).');
  }

  return fetchWithExponentialBackoff_(targetUrl, payload);
}

function fetchWithExponentialBackoff_(url, payloadObj) {
  var backoffScheduleMs = [2000, 8000, 30000];
  var params = {
    method: 'post',
    contentType: 'application/json; charset=UTF-8',
    payload: JSON.stringify(payloadObj),
    muteHttpExceptions: true
  };

  var statusCode = 0;
  var responseText = '';

  for (var attempt = 0; attempt <= backoffScheduleMs.length; attempt++) {
    var response = UrlFetchApp.fetch(url, params);
    statusCode = response.getResponseCode();
    responseText = response.getContentText() || '';

    if (statusCode >= 200 && statusCode < 300) {
      return { ok: true, status: statusCode, attempt: attempt + 1 };
    }

    var shouldRetry = statusCode === 429 || (statusCode >= 500 && statusCode < 600);
    if (!shouldRetry || attempt === backoffScheduleMs.length) {
      throw new Error('Google Chat webhook error HTTP ' + statusCode + ': ' + responseText.slice(0, 300));
    }

    var jitterMs = Math.floor(Math.random() * 500);
    Utilities.sleep(backoffScheduleMs[attempt] + jitterMs);
  }

  throw new Error('Google Chat webhook exhausted retry budget (last HTTP ' + statusCode + ').');
}

function appendThreadReplyOption_(webhookUrl, threadKey) {
  if (!threadKey) {
    return webhookUrl;
  }
  if (webhookUrl.indexOf('messageReplyOption=') !== -1) {
    return webhookUrl;
  }
  var sep = webhookUrl.indexOf('?') === -1 ? '?' : '&';
  return webhookUrl + sep + 'messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD';
}

function isValidHttpsUrl_(candidate) {
  return typeof candidate === 'string' && /^https:\/\/[^\s]+$/i.test(candidate.trim());
}

function escapeHtmlSubset_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
