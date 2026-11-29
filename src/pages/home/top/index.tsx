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

import React from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import './index.scss';
import useBaseUrl from '@docusaurus/useBaseUrl';

const Top = () => {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const quickstart = useBaseUrl('/docs/user/quickstart');
  const [repo, setRepo] = React.useState<{ starCount?: number; forkCount?: number }>({});
  const [releaseNote, setReleaseNote] = React.useState<{ version: string; url: string; date: string } | null>(null);

  React.useEffect(() => {
    // Only run in browser, not during SSR
    if (typeof window === 'undefined') {
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;
    // set timeout
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 5000);

    fetch('https://api.github.com/repos/apache/incubator-seata', { signal })
      .then((res) => {
        if (!res.ok) throw new Error('GitHub metadata unavailable');
        return res.json();
      })
      .then((data) => {
        if (Number.isInteger(data.stargazers_count) && Number.isInteger(data.forks_count)) {
          setRepo({ starCount: data.stargazers_count, forkCount: data.forks_count });
        }
      }).catch((err) => {
        // do nothing
      });

    fetch('https://api.github.com/repos/apache/incubator-seata/releases/latest', { signal })
      .then((res) => {
        if (!res.ok) throw new Error('GitHub metadata unavailable');
        return res.json();
      })
      .then((data) => {
        if (typeof data.tag_name === 'string' && typeof data.html_url === 'string' &&
            data.html_url.startsWith('https://github.com/apache/incubator-seata/releases/') &&
            typeof data.published_at === 'string' && Number.isFinite(Date.parse(data.published_at))) {
          setReleaseNote({ version: data.tag_name, url: data.html_url, date: data.published_at });
        }
      }).catch((err) => {
        // do nothing
      });

    // Cleanup function
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return (
    <section className='top-section' aria-labelledby='home-title'>
      <div className='home-container top-body'>
        <div className='vertical-middle'>
          <h1 id='home-title'>Apache Seata™ <span>(incubating)</span></h1>
          <p className='product-desc'>{translate({ id: 'homepage.briefIntroduction' })}</p>
          <div className='button-area'>
            <Link className='home-action home-action-primary' to={quickstart}>
              {translate({ id: 'homepage.quickstartButton', message: 'Get Started' })}
            </Link>
            <Link className='home-action home-action-secondary' to='https://github.com/apache/incubator-seata'>
              GitHub
            </Link>
          </div>
          <div className='github-buttons'>
            <a
              href='https://github.com/apache/incubator-seata'
              target='_blank'
              rel='noopener noreferrer'
            >
              <div className='star'>
                <img
                  alt=''
                  src={useBaseUrl(
                    '/img/index/TB1FlB1JwHqK1RjSZFPXXcwapXa-32-32.png'
                  )}
                />
                <span className='type'>Star</span>

                <span className='count'>{repo.starCount?.toLocaleString(currentLocale)}</span>
              </div>
            </a>
            <a
              href='https://github.com/apache/incubator-seata/fork'
              target='_blank'
              rel='noopener noreferrer'
            >
              <div className='fork'>
                <img
                  alt=''
                  src={useBaseUrl(
                    '/img/index/TB1zbxSJwDqK1RjSZSyXXaxEVXa-32-32.png'
                  )}
                />
                <span className='type'>Fork</span>

                <span className='count'>{repo.forkCount?.toLocaleString(currentLocale)}</span>
              </div>
            </a>
          </div>
          <div className='release-info'>
            <a href={releaseNote?.url || 'https://github.com/apache/incubator-seata/releases'}>
              <Translate id='homepage.releaseNotes'>Release notes</Translate>
              {releaseNote && <span className='release-version'>{releaseNote.version}</span>}
            </a>
            {releaseNote && (
              <time dateTime={releaseNote.date}>
                <Translate id='homepage.releasedOn' values={{ date: new Date(releaseNote.date).toLocaleDateString(currentLocale) }}>
                  {'Released on {date}'}
                </Translate>
              </time>
            )}
          </div>
        </div>
        <div className='animation' aria-hidden='true'>
          <img
            alt=''
            className='img1'
            src={useBaseUrl(
              '/img/index/TB1evnpJhnaK1RjSZFBXXcW7VXa-702-312.png'
            )}
          />
          <img
            alt=''
            className='img2'
            src={useBaseUrl(
              '/img/index/TB1iau9JcbpK1RjSZFyXXX_qFXa-914-1156.png'
            )}
          />
          <div className='outer-circle' />
          <div className='rotate-circle'>
            <svg viewBox='0 0 404 404' xmlns='http://www.w3.org/2000/svg'>
              <defs>
                <linearGradient id='linear' x1='0%' y1='0%' x2='100%' y2='0%'>
                  <stop offset='0%' stopColor='rgba(17, 186, 250, 1)' />
                  <stop offset='50%' stopColor='rgba(17, 186, 250, 0.1)' />
                  <stop offset='50%' stopColor='rgba(17, 186, 250, 1)' />
                  <stop offset='100%' stopColor='rgba(17, 186, 250, 0.1)' />
                </linearGradient>
              </defs>
              <circle
                cx='202'
                cy='202'
                r='200'
                fill='rgba(0, 0, 0, 0)'
                stroke='url(#linear)'
                strokeWidth='4'
              />
            </svg>
          </div>
          <img
            alt=''
            className='img3'
            src={useBaseUrl(
              '/img/index/TB1EBu.JgHqK1RjSZJnXXbNLpXa-914-1156.png'
            )}
          />
          <img
            alt=''
            className='img4'
            src={useBaseUrl(
              '/img/index/TB115i2JmzqK1RjSZPxXXc4tVXa-186-78.png'
            )}
          />
          <img
            alt=''
            className='img5'
            src={useBaseUrl(
              '/img/index/TB115i2JmzqK1RjSZPxXXc4tVXa-186-78.png'
            )}
          />
        </div>
      </div>
    </section>
  );
};

export default Top;
