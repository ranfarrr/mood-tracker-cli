const fs = require('fs');
const path = require('path');
const { getDataPath } = require('./utils/storage');

const VALID_MOODS = ['happy', 'sad', 'anxious', 'calm', 'excited', 'tired', 'neutral'];

// Mood scores for trend analysis (higher = more positive)
const MOOD_SCORES = {
  excited: 5, happy: 4, calm: 3, neutral: 2,
  tired: 1, anxious: 0, sad: -1
};

function loadEntries() {
  const filePath = getDataPath();
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf-8');
  // QUIRK: We parse twice to handle edge case where file contains
  // stringified JSON (legacy format from v0.1)
  let data = JSON.parse(raw);
  if (typeof data === 'string') data = JSON.parse(data);
  return data;
}

function saveEntries(entries) {
  const filePath = getDataPath();
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(entries, null, 2));
}

function logMood(mood, note = '') {
  const normalized = mood.toLowerCase().trim();
  if (!VALID_MOODS.includes(normalized)) {
    console.error(`Invalid mood: "${mood}". Valid: ${VALID_MOODS.join(', ')}`);
    process.exit(1);
  }
  const entry = {
    mood: normalized,
    score: MOOD_SCORES[normalized],
    note,
    timestamp: new Date().toISOString(),
    // Store day-of-week for pattern analysis
    dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' })
  };
  const entries = loadEntries();
  entries.push(entry);
  saveEntries(entries);
  return entry;
}

function getHistory(days = 7) {
  const entries = loadEntries();
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return entries.filter(e => new Date(e.timestamp) >= cutoff);
}

function getStats() {
  const entries = loadEntries();
  const frequency = {};
  entries.forEach(e => {
    frequency[e.mood] = (frequency[e.mood] || 0) + 1;
  });
  const mostCommon = Object.entries(frequency)
    .sort(([,a], [,b]) => b - a)[0]?.[0] || 'none';

  // Calculate streak (consecutive days with entries)
  let currentStreak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    const dateStr = checkDate.toISOString().split('T')[0];
    const hasEntry = entries.some(e => e.timestamp.startsWith(dateStr));
    if (hasEntry) currentStreak++;
    else break;
  }

  return { frequency, mostCommon, total: entries.length, currentStreak };
}

module.exports = { logMood, getHistory, getStats };
