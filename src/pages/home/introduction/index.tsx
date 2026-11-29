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
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import './index.scss';

export default function Introduction() {
  const diagram = useBaseUrl('/img/index/TB1rDpkJAvoK1RjSZPfXXXPKFXa-794-478.png');
  const overview = useBaseUrl('/docs/overview/what-is-seata');
  const paragraphs = translate({ id: 'homepage.introDesc' }).split(/\n\n+/);
  return (
    <section className='introduction-section' aria-labelledby='introduction-title'>
      <div className='home-container introduction-body'>
        <div className='introduction'>
          <h2 id='introduction-title'>{translate({ id: 'homepage.introTitle' })}</h2>
          {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <Link className='home-text-link' to={overview}>
            {translate({ id: 'homepage.exploreArchitecture', message: 'Explore the architecture' })}
          </Link>
        </div>
        <figure className='architecture-figure'>
          <a href={diagram} target='_blank' rel='noopener noreferrer'>
            <img src={diagram} width='794' height='478' loading='lazy'
              alt={translate({ id: 'homepage.architectureAlt', message: 'Transaction managers and resource managers coordinate microservice transactions with the transaction coordinator.' })} />
          </a>
          <figcaption>{translate({ id: 'homepage.architectureCaption', message: 'How TM, RM and TC coordinate a distributed transaction. Open the diagram at full size.' })}</figcaption>
        </figure>
      </div>
    </section>
  );
}
