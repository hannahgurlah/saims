const { test } = require('node:test');
const assert = require('node:assert/strict');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { execFileSync } = require('node:child_process');

const directory = mkdtempSync(join(tmpdir(), 'saims-transfer-test-'));
process.env.LOCAL_DATABASE_PATH = join(directory, 'test.db');
const { deleteTeacher, transferInventoryItem } = require('../lib/local-data');
const sql = (query) => JSON.parse(execFileSync('sqlite3', ['-json', process.env.LOCAL_DATABASE_PATH, query], { encoding: 'utf8' }) || '[]');

test('transfers every assignment before removal and rejects invalid recipients without changing data', async () => {
  try {
    sql(`CREATE TABLE teachers (id TEXT PRIMARY KEY, school_name TEXT);
      CREATE TABLE inventory_items (id TEXT PRIMARY KEY, assigned_teacher_id TEXT REFERENCES teachers(id),
        assigned_date TEXT, status TEXT, school_name TEXT, updated_at TEXT);
      INSERT INTO teachers VALUES ('source','School A'), ('target','School A'), ('outside','School B'), ('empty','School A');
      INSERT INTO inventory_items VALUES ('one','source','2026-01-01','Assigned','School A',NULL),
        ('two','source','2026-02-01','Maintenance','School A',NULL), ('other','outside',NULL,'Assigned','School B',NULL);`);
    // Individual transfer changes only the chosen item's assignee.
    for (const recipient of ['source', 'missing', 'outside']) {
      await assert.rejects(transferInventoryItem('one', 'source', recipient));
    }
    await transferInventoryItem('one', 'source', 'target');
    assert.equal(sql("SELECT assigned_teacher_id FROM inventory_items WHERE id='one'")[0].assigned_teacher_id, 'target');
    assert.equal(sql("SELECT assigned_teacher_id FROM inventory_items WHERE id='two'")[0].assigned_teacher_id, 'source');
    assert.equal(sql("SELECT assigned_date FROM inventory_items WHERE id='one'")[0].assigned_date, '2026-01-01');
    await assert.rejects(transferInventoryItem('one', 'source', 'outside'));
    await assert.rejects(transferInventoryItem('one', 'source', 'target'));
    await transferInventoryItem('one', 'target', 'source');
    for (const replacement of [null, 'source', 'missing', 'outside']) {
      await assert.rejects(deleteTeacher('source', replacement));
      assert.equal(sql("SELECT COUNT(*) AS count FROM teachers WHERE id='source'")[0].count, 1);
      assert.equal(sql("SELECT COUNT(*) AS count FROM inventory_items WHERE assigned_teacher_id='source'")[0].count, 2);
    }
    await deleteTeacher('source', 'target');
    assert.equal(sql("SELECT COUNT(*) AS count FROM teachers WHERE id='source'")[0].count, 0);
    const items = sql('SELECT id, assigned_teacher_id, assigned_date, status, school_name FROM inventory_items ORDER BY id');
    assert.deepEqual(items, [
      { id:'one', assigned_teacher_id:'target', assigned_date:'2026-01-01', status:'Assigned', school_name:'School A' },
      { id:'other', assigned_teacher_id:'outside', assigned_date:null, status:'Assigned', school_name:'School B' },
      { id:'two', assigned_teacher_id:'target', assigned_date:'2026-02-01', status:'Maintenance', school_name:'School A' },
    ]);
    await deleteTeacher('empty');
    assert.equal(sql("SELECT COUNT(*) AS count FROM teachers WHERE id='empty'")[0].count, 0);
    await assert.rejects(deleteTeacher('missing'));
    // A database failure after reassignment must roll back the transfer as well.
    sql(`INSERT INTO teachers VALUES ('rollback','School A');
      INSERT INTO inventory_items VALUES ('rollback-item','rollback',NULL,'Assigned','School A',NULL);
      CREATE TRIGGER prevent_removal BEFORE DELETE ON teachers WHEN OLD.id='rollback'
        BEGIN SELECT RAISE(ABORT, 'blocked'); END;`);
    await assert.rejects(deleteTeacher('rollback', 'target'));
    assert.equal(sql("SELECT assigned_teacher_id FROM inventory_items WHERE id='rollback-item'")[0].assigned_teacher_id, 'rollback');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
