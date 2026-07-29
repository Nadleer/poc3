const assert = require('assert');
const utils = require('./utils');

console.log('Running utils tests...');

// 1. Test qux_padLeft basic functionality
assert.strictEqual(utils.qux_padLeft('hi', 5, '*'), '***hi');
assert.strictEqual(utils.qux_padLeft('hello', 5, '*'), 'hello');
assert.strictEqual(utils.qux_padLeft('longer_string', 5, '*'), 'longer_string');

// 2. Test qux_padLeft defaults/coercion
assert.strictEqual(utils.qux_padLeft('hi', 5), '   hi');
assert.strictEqual(utils.qux_padLeft(123, 5, '0'), '00123');
assert.strictEqual(utils.qux_padLeft('', 3, '-'), '---');

// 3. Test qux_formatTitle
assert.strictEqual(utils.qux_formatTitle('hi'), ' '.repeat(38) + 'hi');
assert.strictEqual(utils.qux_formatTitle('hi').length, 40);
assert.strictEqual(utils.qux_formatTitle('a'.repeat(45)).length, 45);

// 4. Test legacy/backwards compatibility exports
assert.strictEqual(utils.padLeft, utils.qux_padLeft);
assert.strictEqual(utils.formatTitle, utils.qux_formatTitle);

console.log('All tests passed successfully!');
