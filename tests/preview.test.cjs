const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const catalog = require('../catalog.json');

test('every preview topic returns to the article and all preview URLs belong to its theme', () => {
  for (const {slug, name} of catalog) {
    const read = file => fs.readFileSync(path.join(root, 'build', slug, file), 'utf8');
    const base = 'https://puikinsh.github.io/Colorlib-Blogger-Templates/' + slug + '/';
    const guide = 'https://github.com/puikinsh/Colorlib-Blogger-Templates/blob/codex/collection-preview/themes/' + slug + '/README.md';
    const home = read('index.html');
    for (const anchor of ['download', 'installation']) assert.ok(home.includes(guide + '#' + anchor));
    assert.ok(home.includes('"url": "' + base + '"'));
    for (const file of ['search','empty','404','responsive','media']) {
      assert.match(read(file + '.html'), /name="robots" content="noindex"/);
    }
    const posts = JSON.parse(fs.readFileSync(path.join(root,'themes',slug,'demo.json')));
    assert.equal(posts.length, 12);
    for (const post of posts) {
      const file = post.index === 1 ? 'article.html' : 'article-' + String(post.index).padStart(2,'0') + '.html';
      const page = read(file);
      assert.ok(page.includes('data-canonical="' + base + file + '"'));
      assert.ok(page.includes('"@id": "' + base + file + '"'));
      const tags = [...page.matchAll(/class="cl-tags"><a href="([^"]+)">([^<]+)/g)];
      assert.equal(tags.length, 2);
      for (const [,href,label] of tags) {
        const topic = read(href);
        assert.ok(topic.includes('Stories in ' + label + '</p>'), slug + file);
        assert.ok(topic.includes('href="' + file + '"'), slug + file);
      }
    }
    assert.doesNotMatch(read(name + '-Blogger-Template.xml'), /preview-bar|data-results|preview-device/);
  }
});
