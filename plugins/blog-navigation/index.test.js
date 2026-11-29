/**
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
const test = require('node:test');
const plugin = require('./index');
const {groupPosts, normalizePath} = require('../../src/components/BlogNavigation/model');

const items = [
  {title: 'Seata RPC transport', permalink: '/blog/transport'},
  {title: '中文事务 RPC', permalink: '/blog/transactions'},
  {title: 'Nacos setup', permalink: '/blog/nacos'},
];
const years = {'/blog/transport': '2025', '/blog/transactions': '2024', '/blog/nacos': '2024'};

test('builds locale-specific years from real Date metadata without publishing global data', async () => {
  const navigation = plugin();
  let generated;
  await navigation.contentLoaded({
    allContent: {'docusaurus-plugin-content-blog': {default: {blogPosts: [
      {metadata: {permalink: '/zh-cn/blog/a', date: new Date('2025-01-01T00:00:00Z')}},
      {metadata: {permalink: '/zh-cn/blog/b', date: new Date('2024-12-31T23:59:59Z')}},
    ]}}},
    actions: {createData: async (name, content) => {
      generated = JSON.parse(content);
      return '/generated/' + name;
    }},
  });
  assert.deepEqual(generated, {'/zh-cn/blog/a': '2025', '/zh-cn/blog/b': '2024'});
  assert.equal(navigation.configureWebpack().resolve.alias['@blog-years'], '/generated/years.json');
});

test('groups newest years first without losing posts or changing their order', () => {
  const groups = groupPosts(items, years, '');
  assert.deepEqual(groups.map(({year, posts}) => [year, posts.map(p => p.permalink)]), [
    ['2025', ['/blog/transport']],
    ['2024', ['/blog/transactions', '/blog/nacos']],
  ]);
  assert.equal(groupPosts(items, {}, '')[0].posts.length, 3);
});

test('matches all query words with CJK, whitespace and case normalization', () => {
  assert.deepEqual(groupPosts(items, years, '  rpc  中文 ').flatMap(g => g.posts), [items[1]]);
  assert.equal(groupPosts(items, years, 'RPC').flatMap(g => g.posts).length, 2);
  assert.deepEqual(groupPosts(items, years, 'not found'), []);
  assert.equal(groupPosts(items, years, '  ').flatMap(g => g.posts).length, 3);
});

test('recognizes active articles with encoded characters and trailing slashes', () => {
  assert.equal(normalizePath('/zh-cn/blog/%E4%B8%AD/'), normalizePath('/zh-cn/blog/中'));
  assert.notEqual(normalizePath('/blog/at'), normalizePath('/blog/at-lock'));
});
