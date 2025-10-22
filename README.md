# BF Log Watcher

A simple Node.js script that watches and monitors Battlefield™ 6 Portal log files for real-time updates.

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd bf-log-watcher
   ```
3. Install dependencies:
   ```bash
   # Using npm
   npm install
   
   # Or using pnpm
   pnpm install
   ```

## Usage

Start the log watcher:
```bash
# Using npm
npm start

# Or using pnpm
pnpm start
```

The script will automatically:
- Monitor the Battlefield™ 6 Portal log file located in your system's temp directory
- Display any new log entries in real-time
- Continue watching until you stop the process (Ctrl+C)

## How it works

The script monitors the `PortalLog.txt` file in your system's temporary directory (`%TEMP%\Battlefieldâ„¢ 6\PortalLog.txt`) and displays new content as it's written to the file.

## Stopping the watcher

To stop the log watcher, press `Ctrl+C` in the terminal.

## Dependencies

- `chokidar` - File system watcher for monitoring log file changes