const MOOD_EMOJI = {
  happy: '😊', sad: '😢', anxious: '😰', calm: '😌',
  excited: '🤩', tired: '😴', neutral: '😐'
};

const ANSI = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  reset: '\x1b[0m',
  dim: '\x1b[2m'
};

function colorize(text, color) {
  return `${ANSI[color] || ''}${text}${ANSI.reset}`;
}

function formatTable(entries) {
  const header = `\n  ${'Date'.padEnd(12)} ${'Mood'.padEnd(12)} ${'Note'}`;
  const divider = `  ${'─'.repeat(40)}`;
  const rows = entries.map(e => {
    const date = new Date(e.timestamp).toLocaleDateString();
    const emoji = MOOD_EMOJI[e.mood] || '❓';
    const note = e.note ? colorize(e.note, 'dim') : '';
    return `  ${date.padEnd(12)} ${emoji} ${e.mood.padEnd(9)} ${note}`;
  });
  return [header, divider, ...rows, ''].join('\n');
}

module.exports = { formatTable, colorize, MOOD_EMOJI };
