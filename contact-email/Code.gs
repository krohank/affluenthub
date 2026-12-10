/**
 * Affluent Hub: contact form -> branded email.
 *
 * What it does: the website form posts here, and this script emails
 * connect@afluenthub.com a "New Contact Submission" with the person's name,
 * email, phone, company, service, budget and message. Hitting Reply in Gmail
 * replies straight to the person who filled the form.
 *
 * Setup (5 minutes), see contact-email/README.md:
 *   1. script.google.com > New project > paste this whole file > Save.
 *   2. Pick  testSend  in the function menu > Run > allow access. A sample email arrives.
 *   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy.
 *   4. Copy the Web app URL (ends in /exec) into MAIL_SCRIPT in components/Site.jsx.
 */

var TO = 'affluenthub001@gmail.com';          // who receives the enquiries
var FROM_NAME = 'Affluent Hub Website';     // sender name shown in the inbox
var SITE = 'afluenthub.com';
var NAVY = '#0c1631', GOLD = '#c9a45c', PAPER = '#f8f6f1', MUTED = '#6b7280';

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d._honey) return out_({ ok: true });                 // a bot filled the hidden field: pretend all is well
    var f = clean_(d);
    if (!f.name || !f.phone) return out_({ ok: false, error: 'missing details' });
    send_(f);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function doGet() { return out_({ ok: true, service: 'Affluent Hub contact form' }); }

/* Run this once from the editor: it asks for permission and sends you a sample email. */
function testSend() {
  send_(clean_({
    name: 'Test Person', email: 'test@example.com', phone: '9876543210', company: 'Test Co',
    service: 'Performance marketing', budget: '₹1–5 lakh',
    message: 'This is a sample enquiry to check that the email looks right.', page: 'https://' + SITE + '/contact/'
  }));
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function str_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
}

function one_(v, max) { return str_(v, max).replace(/\s*[\r\n]+\s*/g, ' '); }   // single-line fields: no line breaks (keeps the subject safe)

function clean_(d) {
  var email = one_(d.email, 160);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) email = '';
  return {
    name: one_(d.name, 120), email: email, phone: one_(d.phone, 40), company: one_(d.company, 160),
    service: one_(d.service, 120), budget: one_(d.budget, 60), message: str_(d.message, 3000), page: one_(d.page, 300)
  };
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function waNumber_(phone) {
  var n = String(phone).replace(/\D/g, '');
  if (n.length === 10) return '91' + n;                      // Indian mobile without country code
  if (n.length === 11 && n.charAt(0) === '0') return '91' + n.slice(1);
  return n.length >= 10 ? n : '';
}

function row_(label, valueHtml) {
  return '<tr><td style="padding:9px 14px 9px 0;width:120px;vertical-align:top;color:' + MUTED + ';font-size:14px;">' + label + '</td>' +
         '<td style="padding:9px 0;vertical-align:top;color:' + NAVY + ';font-size:15px;line-height:1.5;">' + valueHtml + '</td></tr>';
}

function button_(href, label, solid) {
  var bg = solid ? GOLD : '#ffffff', fg = solid ? NAVY : NAVY, bd = solid ? GOLD : NAVY;
  return '<a href="' + esc_(href) + '" style="display:inline-block;margin:0 10px 10px 0;padding:11px 22px;border:1px solid ' + bd + ';border-radius:24px;background:' + bg + ';color:' + fg + ';font:600 14px Arial,Helvetica,sans-serif;text-decoration:none;">' + label + '</a>';
}

function buildEmail_(f, when) {
  var wa = waNumber_(f.phone);
  var rows = row_('Name:', '<b>' + esc_(f.name) + '</b>');
  if (f.email) rows += row_('Email:', '<a href="mailto:' + esc_(f.email) + '" style="color:' + NAVY + ';">' + esc_(f.email) + '</a>');
  rows += row_('Phone:', '<a href="tel:' + esc_(f.phone.replace(/[^\d+]/g, '')) + '" style="color:' + NAVY + ';text-decoration:none;">' + esc_(f.phone) + '</a>');
  if (f.company) rows += row_('Company:', esc_(f.company));
  if (f.service) rows += row_('Interested in:', esc_(f.service));
  if (f.budget) rows += row_('Monthly budget:', esc_(f.budget));
  if (f.message) rows += row_('Goal:', esc_(f.message).replace(/\r?\n/g, '<br>'));
  if (f.page) rows += row_('Sent from:', '<span style="color:' + MUTED + ';font-size:13px;">' + esc_(f.page) + '</span>');
  rows += row_('Time:', esc_(when) + ' IST');

  var actions = '';
  if (wa) actions += button_('https://wa.me/' + wa + '?text=' + encodeURIComponent('Hi ' + f.name.split(' ')[0] + ', this is Affluent Hub. Thanks for reaching out.'), 'Reply on WhatsApp', true);
  if (f.email) actions += button_('mailto:' + f.email + '?subject=' + encodeURIComponent('Re: your enquiry to Affluent Hub'), 'Reply by email', false);

  var html =
    '<div style="margin:0;padding:24px 12px;background:#eceae4;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:' + PAPER + ';font-family:Arial,Helvetica,sans-serif;">' +
    '<tr><td style="background:' + NAVY + ';padding:30px 24px;text-align:center;"><div style="font:bold 28px Georgia,\'Times New Roman\',serif;color:' + GOLD + ';">New Contact Submission</div></td></tr>' +
    '<tr><td style="padding:28px 30px 8px;">' +
    '<div style="font:bold 22px Arial,Helvetica,sans-serif;color:' + NAVY + ';margin:0 0 16px;">Contact Details</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-left:3px solid ' + GOLD + ';padding-left:14px;"><tr><td style="padding-left:14px;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + rows + '</table></td></tr></table>' +
    (actions ? '<div style="margin:22px 0 6px;">' + actions + '</div>' : '') +
    '</td></tr>' +
    '<tr><td style="padding:18px 30px 28px;text-align:center;border-top:1px solid #e3dfd5;font-size:12px;color:' + MUTED + ';">This message was generated automatically from the contact form on ' + SITE + '</td></tr>' +
    '</table></div>';

  var text = 'New Contact Submission\n\nName: ' + f.name + (f.email ? '\nEmail: ' + f.email : '') + '\nPhone: ' + f.phone +
    (f.company ? '\nCompany: ' + f.company : '') + (f.service ? '\nInterested in: ' + f.service : '') +
    (f.budget ? '\nMonthly budget: ' + f.budget : '') + (f.message ? '\nGoal: ' + f.message : '') +
    (f.page ? '\nSent from: ' + f.page : '') + '\nTime: ' + when + ' IST\n';
  return { html: html, text: text };
}

function send_(f) {
  var when = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd/MM/yyyy, HH:mm:ss');
  var m = buildEmail_(f, when);
  var opt = { htmlBody: m.html, name: FROM_NAME };
  if (f.email) opt.replyTo = f.email;                        // Reply in Gmail goes to the person who filled the form
  MailApp.sendEmail(TO, 'New Contact Submission from ' + f.name, m.text, opt);
}
