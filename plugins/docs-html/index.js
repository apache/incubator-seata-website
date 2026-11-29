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

const fs = require('node:fs/promises');
const path = require('node:path');

async function cleanDocsHtml(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await cleanDocsHtml(file);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const html = await fs.readFile(file, 'utf8');
      const classes = html.match(/<html\b[^>]*\bclass="([^"]*)"/i)?.[1].split(/\s+/) || [];
      const readingPage = classes.includes('blog-wrapper') || (
        classes.includes('docs-doc-page') &&
        classes.some((value) => ['docs-version-current', 'docs-version-v2.6'].includes(value))
      );
      if (
        html.includes('\0') &&
        readingPage
      ) {
        // React 18 streaming SSR can insert NULs into CJK text and anchors.
        // Remove this workaround after upgrading the renderer and checking CJK output.
        // https://github.com/facebook/docusaurus/issues/9985
        await fs.writeFile(file, html.replace(/\0/g, ''), 'utf8');
      }
    }
  }
}

module.exports = function docsHtml() {
  return {
    name: 'seata-docs-html',
    async postBuild({ outDir }) {
      await cleanDocsHtml(outDir);
    },
  };
};
