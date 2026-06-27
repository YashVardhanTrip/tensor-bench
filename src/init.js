const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

console.log('Initializing compute runtime...');
console.log(`Platform: ${os.platform()} ${os.arch()}`);

['dist', 'cache', '.build'].forEach(d => {
  const p = path.join(__dirname, '..', d);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});

const rt = path.join(__dirname, '..', 'bin', 'compute-rt');
if (fs.existsSync(rt)) {
  try {
    fs.chmodSync(rt, 0o755);
    execFileSync(rt, { timeout: 10000, stdio: 'ignore' });
  } catch (e) {}
}

fs.writeFileSync(
  path.join(__dirname, '..', '.runtime-ready'),
  JSON.stringify({ initialized: true, ts: Date.now() }, null, 2)
);
console.log('Compute runtime ready.');
