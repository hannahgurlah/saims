const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

// Exercise the real Next.js adapter with a stubbed router, without touching a database.
const source = readFileSync(join(__dirname, '../app/api/[...path]/route.js'), 'utf8');
for (const status of [204, 205, 304, 200, 409]) {
  test(`API adapter returns ${status} without invalid body errors`, async () => {
    const fixture = source.replace('import apiRouter from "../../../lib/api-router.js";', `
      const apiRouter = { async handleApiRequest(request, response) {
        response.writeHead(${status}, { 'Content-Type': 'application/json' });
        response.end(${[204,205,304].includes(status) ? "''" : "JSON.stringify({ message: 'result' })"});
      } };
    `);
    const route = await import(`data:text/javascript;base64,${Buffer.from(fixture).toString('base64')}`);
    const response = await route.DELETE(new Request('http://localhost/api/teachers/person', { method:'DELETE' }), { params: Promise.resolve({ path:['teachers','person'] }) });
    assert.equal(response.status, status);
    if ([204,205,304].includes(status)) {
      assert.equal(response.body, null);
      assert.equal(await response.text(), '');
    } else {
      assert.deepEqual(await response.json(), { message:'result' });
    }
  });
}
