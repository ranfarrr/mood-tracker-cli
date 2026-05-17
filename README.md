# 🎭 Mood Tracker CLI

A simple command-line mood tracker that logs your daily moods to a local JSON file.

## Usage

```bash
# Log a mood
npm run log -- happy "great day at work"

# View last 7 days
npm run history

# View last 30 days
npm run history -- 30

# See statistics
npm run stats
```

## Moods

happy · sad · anxious · calm · excited · tired · neutral

## How it works

Entries are stored in `~/.mood-tracker/data.json` so your data persists no matter where you run the command from.
