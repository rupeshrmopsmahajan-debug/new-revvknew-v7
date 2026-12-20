import { EMAIL_TYPES } from './constants.js';

const esc = (v) =>
  String(v ?? '—')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

// Builds a simple text email + a minimal HTML version of the same text
function build(subject, headline, fields = []) {
  const lines = fields.map(([label, value]) => `${label}: ${value ?? '—'}`);
  const text = [headline, '', ...lines].join('\n');
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#222">` +
    `<p><b>${esc(headline)}</b></p>` +
    lines.map((l) => `<div>${esc(l)}</div>`).join('') +
    `</div>`;
  return { subject, text, html };
}

const who = (p) => `${p.ipAddress} (${p.resolvedLocation})`;

export const templates = {
  [EMAIL_TYPES.CONTACT_FORM]: (p) =>
    build('New Contact Form Submission', `Someone from IP ${who(p)} filled the contact form.`, [
      ['Name', `${p.firstName || ''} ${p.lastName || ''}`.trim()],
      ['Email', p.email],
      ['Phone', p.phone],
      ['Company', p.company],
      ['Services', Array.isArray(p.services) ? p.services.join(', ') : p.services],
      ['Message', p.message],
      ['Lead ID', p.id],
    ]),

  //   [EMAIL_TYPES.SERVICE_INQUIRY]: (p) =>
  //     build('New Service Inquiry', `Someone from IP ${who(p)} submitted a service inquiry.`, [
  //       ['Name', p.fullName],
  //       ['Email', p.email],
  //       ['Company', p.companyName],
  //       ['Website', p.website],
  //     ]),

  //   [EMAIL_TYPES.MEDIA_KIT]: (p) =>
  //     build('Media Kit Download Request', `Someone from IP ${who(p)} requested a media kit.`, [
  //       ['Email', p.email],
  //       ['Company', p.companyName],
  //       ['Kit', p.mediaKitType || 'Standard'],
  //     ]),

  //   [EMAIL_TYPES.CHATBOT]: (p) =>
  //     build('Chatbot Lead Captured', `Someone from IP ${who(p)} left their email in the chatbot.`, [
  //       ['Email', p.email],
  //       ['Flow', p.flowContext],
  //       ['Conversation', `\n${p.conversationTrail || '—'}`],
  //     ]),

  //   // Your custom lead form: workEmail + jobTitle
  //   [EMAIL_TYPES.LEAD_FORM]: (p) =>
  //     build(
  //       `New Lead${p.source ? ` (${p.source})` : ''}`,
  //       `Someone from IP ${who(p)} filled the lead form.`,
  //       [
  //         ['Work Email', p.workEmail],
  //         ['Job Title', p.jobTitle],
  //         ['Source', p.source],
  //       ],
  //     ),
};
