const pad = (n) => String(n).padStart(2, '0');
const clean = (s) => s.replace(/\u202f/g, ' ');

const time = (d) =>
  clean(d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));

function stamp(d) {
  const day = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const minutes = -d.getTimezoneOffset();
  const sign = minutes < 0 ? '-' : '+';
  const abs = Math.abs(minutes);
  const gmt = `GMT${sign}${pad(Math.floor(abs / 60))}${pad(abs % 60)}`;
  const abbr =
    new Intl.DateTimeFormat(navigator.language, { timeZoneName: 'short' })
      .formatToParts(d)
      .find((p) => p.type === 'timeZoneName')?.value ?? '';
  const short = /^(GMT|UTC)/.test(abbr) ? '' : ` ${abbr}`;
  return `${day} at ${time(d)} ${zone} time${short} (${gmt})`;
}

export function buildTranscript({ conversation, brand, agent }) {
  const messages = conversation?.messages ?? [];
  const started = new Date(conversation?.createdAt ?? messages[0]?.createdAt ?? Date.now());

  const lines = messages.map((m) => {
    const who = m.role === 'user' ? 'Visitor' : agent;
    return `${time(new Date(m.createdAt ?? started))} | ${who}: ${m.text}`;
  });

  return [
    `Conversation with ${brand}`,
    `Started on ${stamp(started)}`,
    '',
    '---',
    '',
    lines.join('\n\n'),
    '',
    '---',
    `Exported from ${brand} on ${stamp(new Date())}`,
    '',
  ].join('\n');
}

export function downloadTranscript(options) {
  const blob = new Blob([buildTranscript(options)], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `conversation-${options.conversation?.id ?? 'transcript'}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
