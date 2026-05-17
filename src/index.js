const { logMood, getHistory, getStats } = require('./tracker');
const { formatTable, colorize } = require('./utils/display');

const COMMANDS = {
  log: () => {
    const mood = process.argv[3];
    const note = process.argv.slice(4).join(' ');
    if (!mood) {
      console.log('Usage: npm run log -- <mood> [note]');
      console.log('Moods: happy, sad, anxious, calm, excited, tired, neutral');
      process.exit(1);
    }
    const entry = logMood(mood, note);
    console.log(colorize(`✓ Logged: ${entry.mood} at ${entry.timestamp}`, 'green'));
    if (note) console.log(`  Note: "${note}"`);
  },

  history: () => {
    const days = parseInt(process.argv[3]) || 7;
    const entries = getHistory(days);
    if (entries.length === 0) {
      console.log('No entries found. Start logging with: npm run log -- happy');
      return;
    }
    console.log(formatTable(entries));
  },

  stats: () => {
    const stats = getStats();
    console.log('\n📊 Mood Statistics:\n');
    Object.entries(stats.frequency).forEach(([mood, count]) => {
      const bar = '█'.repeat(count) + '░'.repeat(Math.max(0, 10 - count));
      console.log(`  ${mood.padEnd(10)} ${bar} ${count}`);
    });
    console.log(`\n  Most common: ${stats.mostCommon}`);
    console.log(`  Total entries: ${stats.total}`);
    console.log(`  Streak: ${stats.currentStreak} days\n`);
  }
};

const command = process.argv[2] || 'history';

if (COMMANDS[command]) {
  COMMANDS[command]();
} else {
  console.log(`Unknown command: ${command}`);
  console.log('Available: log, history, stats');
}
