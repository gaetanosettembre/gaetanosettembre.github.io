/**
 * Contact form backend for https://gaetanosettembre.github.io
 *
 * Runs as a Google Apps Script web app on the site owner's Google account and
 * emails every valid submission to that same account (no third-party service).
 * This folder starts with "_" so GitHub Pages (Jekyll) does not publish it.
 *
 * Deploy: Deploy > New deployment > Web app
 *         Execute as: Me — Who has access: Anyone
 * After editing: Deploy > Manage deployments > Edit > Version: New version
 * (the /exec URL stays the same).
 */

const LIMITS = { name: 100, email: 254, subject: 200, message: 5000 };
const MAX_PER_HOUR = 20;   // protects the daily email quota (~100/day on free accounts)
const MIN_FILL_MS = 3000;  // humans need more than 3 seconds to fill the form

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Honeypot: hidden field that people never fill. Answer "ok" so bots don't retry.
  if (p.website) return reply_(true);

  if (!(Number(p.elapsed) >= MIN_FILL_MS)) return reply_(false, 'too_fast');

  const name = clean_(p.name, LIMITS.name, true);
  const email = clean_(p.email, LIMITS.email, true);
  const subject = clean_(p.subject, LIMITS.subject, true);
  const message = clean_(p.message, LIMITS.message, false);

  if (!name || !subject || !message || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(email)) {
    return reply_(false, 'invalid');
  }

  // Global limit per hour, so a flood of submissions cannot use up the quota.
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(5000);
    const cache = CacheService.getScriptCache();
    const key = 'count-' + new Date().toISOString().slice(0, 13);
    const count = Number(cache.get(key) || 0);
    if (count >= MAX_PER_HOUR) return reply_(false, 'rate_limited');
    cache.put(key, String(count + 1), 3600);
  } catch (err) {
    return reply_(false, 'busy');
  } finally {
    lock.releaseLock();
  }

  try {
    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      replyTo: email,
      name: 'Website contact form',
      subject: '[Website] ' + subject,
      body: 'Name: ' + name + '\n' +
            'Email: ' + email + '\n\n' +
            message + '\n\n' +
            '-- \nSent from the contact form on gaetanosettembre.github.io'
    });
  } catch (err) {
    return reply_(false, 'send_failed');
  }
  return reply_(true);
}

// Lets you check the deployment from a browser without sending any email.
function doGet() {
  return reply_(true, null, 'contact form endpoint is running');
}

function clean_(value, max, singleLine) {
  let v = String(value || '').trim();
  if (singleLine) v = v.replace(/[\r\n]+/g, ' ');
  return v.slice(0, max);
}

function reply_(ok, error, info) {
  const body = { ok: ok };
  if (error) body.error = error;
  if (info) body.info = info;
  return ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}
