/*
 * Licensed to the Apache Software Foundation (ASF) under one or more
 * contributor license agreements.  See the NOTICE file distributed with
 * this work for additional information regarding copyright ownership.
 * The ASF licenses this file to You under the Apache License, Version 2.0
 * (the "License"); you may not use this file except in compliance with
 * the License.  You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const docsHtml = require('./index');

test('cleans CJK text and anchors only in current/v2.6 docs and blog HTML', async (t) => {
  const outDir = await fs.mkdtemp(path.join(os.tmpdir(), 'seata-docs-html-'));
  t.after(() => fs.rm(outDir, { recursive: true, force: true }));
  const content = '<a href="#配置\0参数">配置\0参数</a><h2 id="配置参数">配置参数</h2><pre>\\u0000</pre>';
  const fixtures = [
    ['docs/next/page.html', 'docs-doc-page docs-version-current', true],
    ['zh-cn/docs/page.html', 'docs-version-v2.6 docs-doc-page', true],
    ['docs/v2.5/page.html', 'docs-doc-page docs-version-v2.5', false],
    ['blog/page.html', 'blog-wrapper blog-post-page', true],
    ['zh-cn/blog/index.html', 'blog-wrapper blog-list-page', true],
    ['blog/tags/example.html', 'blog-wrapper blog-tags-post-list-page', true],
    ['page.html', '', false],
    ['docs/page.js', 'docs-doc-page docs-version-current', false],
  ];
  for (const [relative, classes] of fixtures) {
    const file = path.join(outDir, relative);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, `<html class="${classes}">${content}</html>`);
  }
  await docsHtml().postBuild({ outDir });
  for (const [relative, classes, clean] of fixtures) {
    const expected = `<html class="${classes}">${clean ? content.replace(/\0/g, '') : content}</html>`;
    assert.equal(await fs.readFile(path.join(outDir, relative), 'utf8'), expected, relative);
  }
  // Running the hook again must not change already-clean output.
  await docsHtml().postBuild({ outDir });
  assert.equal((await fs.readFile(path.join(outDir, fixtures[0][0]), 'utf8')).includes('\0'), false);
});
