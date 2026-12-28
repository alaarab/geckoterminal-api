const { TestEnvironment } = require('jest-environment-node');
const { setTimeout: wait } = require('node:timers/promises');

// The shared public endpoint rate-limited the sixth consecutive request in CI.
// Space the live cases before Jest starts their timers. Each still runs once,
// with the usual timeout and the real HTTP response, including any errors.
module.exports = class LiveApiEnvironment extends TestEnvironment {
  async handleTestEvent(event) {
    if (event.name !== 'test_fn_start') return;
    if (this.nextStart) await wait(Math.max(0, this.nextStart - performance.now()));
    this.nextStart = performance.now() + 12_500;
  }
};
