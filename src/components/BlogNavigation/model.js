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

function normalizePath(path) {
  return decodeURI(path).replace(/\/+$/, '');
}

function groupPosts(items, years, query) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const groups = new Map();
  for (const item of items) {
    if (!words.every((word) => item.title.toLocaleLowerCase().includes(word))) continue;
    const year = years[item.permalink] || '';
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year).push(item);
  }
  return Array.from(groups, ([year, posts]) => ({year, posts}))
    .sort((a, b) => b.year.localeCompare(a.year));
}

module.exports = {normalizePath, groupPosts};
