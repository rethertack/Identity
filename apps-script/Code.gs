function doPost(event) {
  const properties = PropertiesService.getScriptProperties();
  const allowedOrigin = String(properties.getProperty('ALLOWED_ORIGIN') || '').trim();
  if (!isValidOrigin(allowedOrigin)) {
    return HtmlService.createHtmlOutput('Contact service configuration is incomplete.');
  }

  const input = event && event.parameter ? event.parameter : {};
  const requestId = cleanText(input.request_id, 80);
  const respond = (result) => contactResponse({
    channel: 'identity-contact-form',
    requestId,
    ...result
  }, allowedOrigin);

  if (input.origin !== allowedOrigin) {
    return respond({ status: 'error', message: 'This contact request could not be verified.' });
  }
  if (!/^[\w-]{8,80}$/.test(requestId)) {
    return respond({ status: 'error', message: 'This contact request could not be verified.' });
  }
  if (cleanText(input.website, 200)) {
    return respond({ status: 'error', message: 'The inquiry could not be accepted.' });
  }

  const inquiry = {
    name: cleanText(input.name, 80),
    email: cleanText(input.email, 254).toLowerCase(),
    phone: cleanText(input.phone, 32),
    topic: cleanText(input.topic, 100),
    message: cleanMessage(input.message, 3000)
  };

  if (!inquiry.name || !isValidEmail(inquiry.email) || !isValidPhone(inquiry.phone)
    || !inquiry.topic || inquiry.message.length < 10 || input.consent !== 'yes') {
    return respond({ status: 'error', message: 'Please check the form details and consent, then try again.' });
  }

  const emailDestination = String(properties.getProperty('EMAIL_DESTINATION') || '').trim();
  if (!isValidEmail(emailDestination)) {
    return respond({ status: 'error', message: 'The contact service is not fully configured yet.' });
  }

  if (!allowInquiry(inquiry.email)) {
    return respond({ status: 'error', message: 'Too many recent inquiries. Please try again later.' });
  }

  let emailSent = false;
  let whatsappSent = false;

  try {
    MailApp.sendEmail({
      to: emailDestination,
      replyTo: inquiry.email,
      name: 'Portfolio Inquiry',
      subject: `Portfolio inquiry: ${inquiry.topic}`,
      body: [
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Phone / WhatsApp: ${inquiry.phone}`,
        `Inquiry type: ${inquiry.topic}`,
        '',
        inquiry.message
      ].join('\n')
    });
    emailSent = true;
  } catch (error) {
    console.error(`Inquiry email delivery failed: ${String(error)}`);
  }

  try {
    whatsappSent = sendWhatsAppNotification(properties, inquiry);
  } catch (error) {
    console.error(`Inquiry WhatsApp notification failed: ${String(error)}`);
  }

  if (emailSent && whatsappSent) {
    return respond({
      status: 'success',
      message: 'Your inquiry was delivered to email and WhatsApp.'
    });
  }
  if (emailSent || whatsappSent) {
    return respond({
      status: 'partial',
      message: emailSent
        ? 'Your inquiry reached email, but WhatsApp delivery could not be confirmed. Please do not resubmit.'
        : 'Your inquiry reached WhatsApp, but email delivery could not be confirmed. Please do not resubmit.'
    });
  }
  return respond({
    status: 'error',
    message: 'We could not deliver your inquiry. Please try again later.'
  });
}

function sendWhatsAppNotification(properties, inquiry) {
  const requiredProperties = [
    'WHATSAPP_ACCESS_TOKEN',
    'WHATSAPP_PHONE_NUMBER_ID',
    'WHATSAPP_RECIPIENT',
    'WHATSAPP_TEMPLATE_NAME',
    'WHATSAPP_TEMPLATE_LANGUAGE',
    'WHATSAPP_GRAPH_API_VERSION'
  ];
  const settings = {};
  requiredProperties.forEach((key) => {
    settings[key] = String(properties.getProperty(key) || '').trim();
  });
  if (requiredProperties.some((key) => !settings[key])) return false;
  if (!/^v\d+\.\d+$/.test(settings.WHATSAPP_GRAPH_API_VERSION)
    || !/^\d+$/.test(settings.WHATSAPP_PHONE_NUMBER_ID)
    || !/^\d{8,15}$/.test(settings.WHATSAPP_RECIPIENT)) return false;

  const parameters = [
    inquiry.name,
    inquiry.email,
    inquiry.phone,
    inquiry.topic,
    inquiry.message.slice(0, 900)
  ].map((text) => ({ type: 'text', text }));

  const response = UrlFetchApp.fetch(
    `https://graph.facebook.com/${settings.WHATSAPP_GRAPH_API_VERSION}/${settings.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: `Bearer ${settings.WHATSAPP_ACCESS_TOKEN}` },
      payload: JSON.stringify({
        messaging_product: 'whatsapp',
        to: settings.WHATSAPP_RECIPIENT,
        type: 'template',
        template: {
          name: settings.WHATSAPP_TEMPLATE_NAME,
          language: { code: settings.WHATSAPP_TEMPLATE_LANGUAGE },
          components: [{ type: 'body', parameters }]
        }
      }),
      muteHttpExceptions: true
    }
  );

  if (response.getResponseCode() >= 200 && response.getResponseCode() < 300) return true;
  console.error(`WhatsApp API returned ${response.getResponseCode()}: ${response.getContentText()}`);
  return false;
}

function allowInquiry(email) {
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    email,
    Utilities.Charset.UTF_8
  );
  const key = `inquiry_${Utilities.base64EncodeWebSafe(digest).replace(/=+$/, '')}`;
  const cache = CacheService.getScriptCache();
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const count = Number(cache.get(key) || 0);
    if (count >= 3) return false;
    cache.put(key, String(count + 1), 3600);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function contactResponse(result, allowedOrigin) {
  const message = JSON.stringify(result).replace(/</g, '\\u003c');
  const target = JSON.stringify(allowedOrigin);
  const html = `<!doctype html><meta charset="utf-8"><script>window.top.postMessage(${message}, ${target});</script>`;
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function cleanText(value, maxLength) {
  return String(value || '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function cleanMessage(value, maxLength) {
  return String(value || '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  const digits = value.replace(/\D/g, '');
  return /^\+?[0-9\s().-]{8,32}$/.test(value) && digits.length >= 8 && digits.length <= 15;
}

function isValidOrigin(value) {
  return /^https:\/\/[a-z0-9.-]+$/i.test(value);
}
