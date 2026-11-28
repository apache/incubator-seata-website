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
import { translate } from '@docusaurus/Translate';
import { Button, ButtonType } from '../../../components';

import './index.scss';
import useBaseUrl from '@docusaurus/useBaseUrl';

const topData = {
  brandName: 'Apache Seata™ (incubating)',
  briefIntroduction: translate({
    id: 'homepage.briefIntroduction',
  }),
  buttons: [
    {
      text: translate({ id: 'homepage.quickstartButton', message: '快速入门' }),
      link: 'docs/user/quickstart',
      type: 'primary',
    },
    {
      text: 'GitHub',
      link: 'https://github.com/apache/incubator-seata',
      type: 'normal',
      target: '_blank',
    },
  ],
};

const Top = () => {
  const [repo, setRepo] = React.useState({
    starCount: '',
    forkCount: '',
  });
  const [releaseNote, setReleaseNote] = React.useState({
    version: 'v2.5.0',
    url: 'https://github.com/apache/incubator-seata/releases/tag/v2.5.0',
    date: '2025/08/05',
  });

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
      .then((res) => res.json())
      .then((data) => {
        setRepo({
          starCount: `${data.stargazers_count}`,
          forkCount: `${data.forks_count}`,
        });
      }).catch((err) => {
        // do nothing
      });
      
    fetch('https://api.github.com/repos/apache/incubator-seata/releases/latest', { signal })
      .then((res) => res.json())
      .then((data) => {
        setReleaseNote({
          version: data.name,
          url: data.html_url,
          date: new Date(data.published_at).toLocaleDateString(),
        });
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
    <section className='top-section'>
      <div className='top-body'>
        <div className='vertical-middle'>
          <div className='product-name'>
            <h1>{topData.brandName}</h1>
          </div>
          <p className='product-desc'>{topData.briefIntroduction}</p>
          <div className='button-area'>
            {topData.buttons.map((b) => (
              <Button
                type={b.type as ButtonType}
                key={b.text}
                link={b.link}
                target={b.target}
              >
                {b.text}
              </Button>
            ))}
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
                <span className='line' />
                <span className='count'>{repo.starCount}</span>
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
                <span className='line' />
                <span className='count'>{repo.forkCount}</span>
              </div>
            </a>
          </div>
          <div className='version-note'>
            <a target='_blank' rel='noopener noreferrer' href={releaseNote.url}>
              Release Note of {releaseNote.version}
            </a>
          </div>
          <div className='release-date'>Released on {releaseNote.date}</div>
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
