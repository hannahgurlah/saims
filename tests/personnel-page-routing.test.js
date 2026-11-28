const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { join } = require('node:path');

for (const script of ['main.js', 'public/main.js']) {
  test(`${script}: personnel profile follows data-loading route rather than account route`, () => {
    const source = readFileSync(join(__dirname, '..', script), 'utf8');
    const declaration = source.match(/^const isAccountPage = .+;$/m)[0];
    const isAccount = (pathname, isSettingsPage = false, isUserSettingsPage = false) =>
      runInNewContext(`${declaration}\nisAccountPage`, { window: { location: { pathname } }, isSettingsPage, isUserSettingsPage });
    assert.equal(isAccount('/personnel-profile.html'), false);
    assert.equal(isAccount('/personnel-edit.html'), false);
    assert.equal(isAccount('/personnel-new.html'), false);
    assert.equal(isAccount('/profile.html'), true);
    assert.equal(isAccount('profile.html'), true);
    assert.equal(isAccount('/settings.html', true), true);
    assert.equal(isAccount('/user-settings.html', false, true), true);
  });
}
