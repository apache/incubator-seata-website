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

import React, {type ReactNode} from 'react';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

export default function HistoryTimeline({children}: {children: ReactNode}) {
  return (
    <ol className={styles.timeline} role="list">
      {children}
    </ol>
  );
}

type MilestoneProps = {
  date: string;
  dateTime: string;
  id: string;
  title: string;
  children: ReactNode;
};

export function Milestone({date, dateTime, id, title, children}: MilestoneProps) {
  return (
    <li className={styles.milestone}>
      <time className={styles.date} dateTime={dateTime}>{date}</time>
      <div className={styles.content}>
        <Heading as="h2" id={id} className={styles.title}>{title}</Heading>
        {children}
      </div>
    </li>
  );
}
