import fs from 'fs';
import chokidar from 'chokidar';
import path from 'path';

const filePath = path.join(
  process.env.TEMP || process.env.TMP,
  'Battlefieldâ„¢ 6',
  'PortalLog.txt'
);

console.log('Watching BF6 Portal log file at:', filePath);

let lastSize = 0;

const readNewData = () => {
  fs.stat(filePath, (err, stats) => {
    if (err) return console.error('Error reading file stats:', err);

    if (stats.size > lastSize) {
      const stream = fs.createReadStream(filePath, {
        start: lastSize,
        end: stats.size
      });

      stream.on('data', chunk => {
        process.stdout.write(chunk.toString());
      });

      lastSize = stats.size;
    }
  });
};

chokidar.watch(filePath, { persistent: true }).on('change', readNewData);

console.log('Watching for updates...');
