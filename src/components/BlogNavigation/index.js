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

import React, {useEffect, useId, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import {useLocation} from '@docusaurus/router';
import {useVisibleBlogSidebarItems} from '@docusaurus/theme-common/internal';
import years from '@blog-years';
import {groupPosts, normalizePath} from './model';
import styles from './styles.module.css';

export default function BlogNavigation({sidebar, mobile = false}) {
  const items = useVisibleBlogSidebarItems(sidebar.items);
  const {pathname} = useLocation();
  const [query, setQuery] = useState('');
  const searchId = useId();
  const listRef = useRef(null);
  const activeRef = useRef(null);
  const inputRef = useRef(null);
  const activeItem = items.find((item) => normalizePath(item.permalink) === normalizePath(pathname));
  const activeYear = activeItem && years[activeItem.permalink];
  const groups = groupPosts(items, years, query);
  const count = groups.reduce((total, group) => total + group.posts.length, 0);

  useEffect(() => {
    setQuery('');
  }, [pathname]);

  useEffect(() => {
    if (mobile || query || !activeRef.current || !listRef.current) return;
    const list = listRef.current;
    const item = activeRef.current;
    const offset = item.getBoundingClientRect().top - list.getBoundingClientRect().top;
    list.scrollTop += offset - (list.clientHeight - item.offsetHeight) / 2;
  }, [pathname, query, mobile]);

  return (
    <nav className={mobile ? styles.mobile : styles.navigation} aria-label={sidebar.title}>
      <div className={styles.header}>
        <div className={styles.title}>{sidebar.title}</div>
        <label className={styles.label} htmlFor={searchId}>
          <Translate id="blog.navigation.search">Search article titles</Translate>
        </label>
        <div className={styles.search}>
          <input
            ref={inputRef}
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
            placeholder={translate({id: 'blog.navigation.placeholder', message: 'e.g. TCC, Nacos, RPC'})}
          />
          {query && (
            <button type="button" onClick={() => {setQuery(''); inputRef.current?.focus();}}>
              <Translate id="blog.navigation.clear">Clear</Translate>
            </button>
          )}
        </div>
        <p className={styles.count} role="status">
          <Translate id="blog.navigation.count" values={{count}}>{'Articles: {count}'}</Translate>
        </p>
      </div>
      <div className={styles.groups} ref={listRef}>
        {groups.length === 0 && (
          <p className={styles.empty}>
            <Translate id="blog.navigation.empty">No matching articles. Try another title or keyword.</Translate>
          </p>
        )}
        {groups.map(({year, posts}, index) => (
          <details
              key={pathname + year + Boolean(query.trim())}
              className={styles.year}
              open={Boolean(query.trim()) || year === activeYear || index === 0}>
            <summary>
              <span>{year || <Translate id="blog.navigation.undated">Other articles</Translate>}</span>
              <span className={styles.yearCount}>{posts.length}</span>
            </summary>
            <ul>
              {posts.map((item) => {
                const active = normalizePath(item.permalink) === normalizePath(pathname);
                return (
                  <li key={item.permalink} ref={active ? activeRef : undefined}>
                    <Link
                        to={item.permalink}
                        aria-current={active ? 'page' : undefined}
                        className={active ? styles.active : styles.link}>
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </nav>
  );
}
