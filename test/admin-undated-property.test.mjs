import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const admin = vm.createContext({ document: { addEventListener() {} } });
vm.runInContext(readFileSync(new URL('../admin/admin.js', import.meta.url), 'utf8'), admin);
const batch = JSON.parse(readFileSync(new URL('../data/imports/smith-reviewed-properties.json', import.meta.url)));
const connection = batch.find(row => row.entry_type === 'IND_PROPERTY');

function validate(entry) {
  admin.entry = entry;
  return vm.runInContext('validateEntry(entry)', admin);
}

test('documented property connection accepts an unknown date, retaining required endpoints', () => {
  assert.ok(connection, 'reviewed batch includes the caption connection');
  for (const date_from of ['', undefined]) {
    const result = validate({ ...connection, date_from });
    assert.equal(result.errors.length, 0, JSON.stringify(result));
    assert.equal(result.warnings.length, 0, JSON.stringify(result));
  }
  for (const field of ['ind_id', 'prop_id']) {
    const result = validate({ ...connection, [field]: '' });
    assert.ok(result.errors.some(error => error.includes(field)));
  }
});

test('other composite relationships still require their existing date field', () => {
  for (const entry of [
    { entry_type: 'IND_CHURCH', ind_id: 'ind_082', ch_id: 'ch_001' },
    { entry_type: 'IND_UNIT', ind_id: 'ind_082', unit_id: 'unit_001' },
  ]) {
    assert.ok(validate(entry).errors.some(error => error.includes('date_from')));
  }
});

test('write handler persists an undated connection and recognizes its later duplicate', async () => {
  const headers = ['ind_id', 'prop_id', 'relationship', 'role', 'date_from', 'date_to', 'source_ids'];
  const stored = [];
  const values = {
    async get({ range }) {
      return { data: { values: range.startsWith('IND_PROPERTY!') ? [headers, ...stored] : [[]] } };
    },
    async append({ range, resource }) {
      if (range.startsWith('IND_PROPERTY!')) stored.push(...resource.values);
    },
    async update() { throw new Error('Undated new connections must not overwrite an existing row'); },
  };
  const ctx = vm.createContext({
    exports: {}, console,
    process: { env: { ADMIN_PASSWORD: 'test-only', GOOGLE_SHEETS_ID: 'test-sheet' } },
    require(name) {
      assert.equal(name, 'googleapis');
      return { google: { auth: { JWT: function () {} }, sheets: () => ({ spreadsheets: { values } }) } };
    },
  });
  vm.runInContext(readFileSync(new URL('../netlify/functions/sheets-write.js', import.meta.url), 'utf8'), ctx);
  const event = { httpMethod: 'POST', headers: { 'x-admin-password': 'test-only' }, body: JSON.stringify([connection]) };
  const first = JSON.parse((await ctx.exports.handler(event)).body);
  assert.equal(first.errors.length, 0);
  assert.equal(first.written.length, 1);
  assert.equal(stored[0][headers.indexOf('date_from')], '');
  assert.equal(stored[0][headers.indexOf('relationship')], connection.relationship);
  const second = JSON.parse((await ctx.exports.handler(event)).body);
  assert.equal(second.written.length, 0);
  assert.equal(second.skipped.length, 1);
  assert.equal(second.skipped[0].reason, 'duplicate');
  assert.equal(stored.length, 1);
});
