const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const sharedStatePath = path.join(__dirname, '.shared-test-state.json');

test('writes and reads shared state file', () => {
  fs.writeFileSync(sharedStatePath, JSON.stringify({ status: 'writing' }));
  const current = JSON.parse(fs.readFileSync(sharedStatePath, "utf8"));
  assert.equal(current.status, 'writing');
  if (fs.existsSync(sharedStatePath)) {
    fs.unlinkSync(sharedStatePath);
  }
});
