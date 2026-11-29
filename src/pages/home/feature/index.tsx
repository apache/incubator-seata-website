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
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import './index.scss';

const data = {
  list: [
    {
      title: translate({
        id: 'homepage.featureListTitle1',
        message: '微服务框架支持',
      }),
      content: [
        translate({
          id: 'homepage.featureListContent1',
          message:
            '目前已支持Dubbo、Spring Cloud、Sofa-RPC、Motan 和 gRPC 等RPC框架，其他框架持续集成中',
        }),
      ],
    },
    {
      title: translate({
        id: 'homepage.featureListTitle2',
        message: 'AT 模式',
      }),
      content: [
        translate({
          id: 'homepage.featureListContent2',
          message:
            '提供无侵入自动补偿的事务模式，目前已支持MySQL、Oracle、PostgreSQL、TiDB、MariaDB、DaMeng、PolarDB-X 2.0、SQLServer。DB2开发中',
        }),
      ],
    },
    {
      title: translate({
        id: 'homepage.featureListTitle3',
        message: 'TCC 模式',
      }),
      content: [
        translate({
          id: 'homepage.featureListContent3',
          message: '通过业务自定义的 Try、Confirm 和 Cancel 操作协调事务。应用实现资源预留、确认提交和取消回滚，可协调不支持本地事务的资源，满足精细控制业务行为的需求。',
        }),
      ],
    },
    {
      title: translate({
        id: 'homepage.featureListTitle4',
        message: 'Saga 模式',
      }),
      content: [
        translate({
          id: 'homepage.featureListContent4',
          message: '基于状态机引擎编排长业务流程，各参与服务独立提交本地事务。后续步骤失败时，由应用定义的补偿逻辑撤销此前已完成步骤的业务影响，适合跨服务、执行时间较长的事务场景。',
        }),
      ],
    },
    {
      title: translate({
        id: 'homepage.featureListTitle5',
        message: 'XA 模式',
      }),
      content: [
        translate({
          id: 'homepage.featureListContent5',
          message:
            '通过支持 XA 协议的 JDBC 数据库协调分布式事务。数据库负责分支的准备、提交和回滚，Seata 在统一的事务框架下协调全局结果，应用可沿用熟悉的本地事务编程模型。',
        }),
      ],
    },
    {
      title: translate({ id: 'homepage.featureListTitle6', message: '高可用' }),
      content: [
        translate({
          id: 'homepage.featureListContent6',
          message:
            '支持存算分离的集群模式，计算节点可水平扩展，存储支持数据库和 Redis。Raft集群模式进入beta验证阶段',
        }),
      ],
    },
    {
      title: translate({
        id: 'homepage.featureListTitle7',
        message: 'GoLang Implementation & Ecosystem',
      }),
      content: [
        translate({
          id: 'homepage.featureListContent7',
          message: 'Seata has a native GoLang implementation for high-performance transactions. Discover the entire ecosystem, including the Seata-Go repository, Kubernetes support, and CLI tool.',
        }),
      ],
    },
  ],
};

const modes = [
  { ...data.list[1], href: '/docs/dev/mode/at-mode' },
  { ...data.list[2], href: '/docs/dev/mode/tcc-mode' },
  { ...data.list[3], href: '/docs/dev/mode/saga-mode' },
  { ...data.list[4], href: '/docs/dev/mode/xa-mode' },
];
const ecosystem = [
  { ...data.list[0], href: '/docs/user/microservice' },
  { ...data.list[5], href: '/docs/ops/deploy-ha' },
  { ...data.list[6], href: 'https://github.com/apache/incubator-seata-go' },
];

export default function Feature() {
  return (
    <>
      <section className='feature-section' aria-labelledby='feature-title'>
        <div className='home-container'>
          <h2 id='feature-title'>{translate({ id: 'homepage.transactionModes', message: 'Four transaction modes' })}</h2>
          <ul className='mode-grid'>
            {modes.map(feature => <Item feature={feature} key={feature.href} />)}
          </ul>
        </div>
      </section>
      <section className='ecosystem-section' aria-labelledby='ecosystem-title'>
        <div className='home-container'>
          <h2 id='ecosystem-title'>{translate({ id: 'homepage.integrationTitle', message: 'Integration and deployment' })}</h2>
          <ul className='ecosystem-grid'>
            {ecosystem.map(feature => <Item feature={feature} key={feature.href} />)}
          </ul>
        </div>
      </section>
    </>
  );
}

function Item({ feature }) {
  const href = useBaseUrl(feature.href);
  return (
    <li className='home-feature'>
      <h3><Link to={href}>{feature.title}</Link></h3>
      {feature.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </li>
  );
}
