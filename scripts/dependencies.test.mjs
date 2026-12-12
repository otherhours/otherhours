// Adapted from Otherhours Primer’s catalog dependency tests (public/primer-web/LICENSE.txt).
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import test from 'node:test';
import {applyPatches, diffWords, structuredPatch} from 'diff';
import picomatch from 'picomatch';

test('all locked copies use the patched upstream archives', () => {
  const {packages} = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)));
  const fixes = {
    diff: {
      resolved: 'https://codeload.github.com/kpdecker/jsdiff/tar.gz/a2919b09726117d5a69bb9151704ad02f6e637d1',
      integrity: 'sha512-Hta4cE5z6y3Mp1emyfWeT4cPpjERia/Oddxh8bRbzGdS59QUEKkILck2K1YuW2fnFDvMFmzwLLgIAPFvOXKfEA==',
    },
    picomatch: {
      resolved: 'https://codeload.github.com/micromatch/picomatch/tar.gz/838c9d791cbd0e7c92e858f71ae38f6597416c09',
      integrity: 'sha512-IqN9bdUhZTcAt+RIDjKct2gQN24LtY/RO0xvJfYEppTJeA0Cp9w2V1PEyZfYqxJJ503SN6AcfUZe7foPL4C+LQ==',
    },
  };
  for (const [name, source] of Object.entries(fixes)) {
    const copies = Object.entries(packages).filter(([path]) => path.endsWith('node_modules/' + name));
    assert.ok(copies.length, name);
    for (const [path, entry] of copies) {
      assert.equal(entry.resolved, source.resolved, path);
      assert.equal(entry.integrity, source.integrity, path);
    }
  }
});

test('Astro can load word diffs through both Node entry points', () => {
  const require = createRequire(import.meta.url);
  for (const compare of [diffWords, require('diff').diffWords]) {
    const changes = compare('Otherhours', 'Otherhours UI');
    assert.equal(changes.find(change => change.added)?.value.trim(), 'UI');
  }
});

test('synchronous patch callbacks finish before the next file starts', () => {
  const patches = ['one', 'two'].map(name => structuredPatch(name, name, 'draft\n', 'ready\n'));
  const events = [];
  applyPatches(patches, {
    loadFile(file, done) {
      events.push(file.oldFileName);
      done(null, 'draft\n');
    },
    patched(file, content, done) {
      assert.equal(content, 'ready\n');
      done();
      events.push('saved');
    },
    complete(error) {
      assert.ifError(error);
      events.push('complete');
    },
  });
  assert.deepEqual(events, ['one', 'saved', 'two', 'saved', 'complete']);
});

test('glob matching includes nested paths containing a line break', () => {
  const matches = picomatch('specs/**/button.yaml');
  assert.ok(matches('specs/controls/button.yaml'));
  assert.ok(matches('specs/line\nbreak/button.yaml'));
  assert.equal(matches('specs/controls/button.json'), false);
});
