'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

test('editing either time clears the previous planner result', () => {
  const elements = new Map();
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, new EventTarget());
      return elements.get(id);
    }
  };
  const get = document.getElementById;
  const CRA = { ...require('./core'), controls: [] };
  runInNewContext(readFileSync(__dirname + '/app.js', 'utf8'), { document, CRA });
  get('event').value = 'incident';
  get('aware').value = '2027-01-30T10:00';
  get('anchor').value = '2027-01-31T10:00';
  for (const id of ['aware', 'anchor']) {
    get('calculate').onclick();
    assert.match(get('dates').textContent, /2027-02-28/);
    get(id).dispatchEvent(new Event('input'));
    assert.doesNotMatch(get('dates').textContent, /2027/);
    assert.match(get('dates').textContent, /again/);
  }
});
