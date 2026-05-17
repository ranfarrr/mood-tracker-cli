const path = require('path');
const os = require('os');

/**
 * Returns the path to the mood data JSON file.
 * Uses ~/.mood-tracker/data.json so data persists across directories.
 * 
 * NOTE: On Windows, os.homedir() may return a OneDrive-redirected path,
 * which can cause sync conflicts if the user has cloud backup enabled.
 */
function getDataPath() {
  return path.join(os.homedir(), '.mood-tracker', 'data.json');
}

module.exports = { getDataPath };
