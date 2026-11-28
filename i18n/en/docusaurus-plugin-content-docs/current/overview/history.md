---
title: History
keywords: [Seata, History, Fescar]
description: Key milestones in Seata's history, from its distributed transaction roots to open source and the Apache Incubator.
hide_table_of_contents: true
---

import HistoryTimeline, {Milestone} from '@site/src/components/HistoryTimeline';

# Project history

Seata grew out of distributed transaction systems built for e-commerce, payment, and logistics. These milestones trace its journey from internal middleware to an open-source project and the Apache Incubator.

<HistoryTimeline>
<Milestone date="2007" dateTime="2007" id="transaction-roots" title="Distributed transaction roots">

Alibaba and Ant Group began developing internal distributed transaction middleware to keep data consistent across business systems. These efforts included TXC (Taobao Transaction Constructor) and XTS (eXtended Transaction Service).

</Milestone>
<Milestone date="2013" dateTime="2013" id="cloud-services" title="From internal systems to cloud services">

The technology reached enterprise customers through distributed transaction cloud services: GTS (Global Transaction Service) on Alibaba Cloud and DTX (Distributed Transaction-eXtended) on Financial Cloud.

</Milestone>
<Milestone date="January 2019" dateTime="2019-01" id="fescar-open-source" title="Fescar becomes open source">

Alibaba open-sourced Fescar, short for Fast & Easy Commit and Rollback, making the project available for developers to use and contribute to.

</Milestone>
<Milestone date="April 2019" dateTime="2019-04" id="seata-community" title="Fescar becomes Seata">

Ant Group's data middleware team joined the community. Fescar was renamed Seata (Simple Extensible Autonomous Transaction Architecture), and the repository moved from the Alibaba GitHub organization to the independent Seata organization to support a more open and neutral community.

</Milestone>
<Milestone date="December 2019" dateTime="2019-12" id="first-ga-release" title="Seata 1.0.0 reaches general availability">

The community released Seata 1.0.0 GA, marking the project's first general availability release.

</Milestone>
<Milestone date="29 October 2023" dateTime="2023-10-29" id="apache-incubator" title="Seata enters the Apache Incubator">

Following its donation by Alibaba and Ant Group, Seata entered the Apache Incubator under The Apache Software Foundation (ASF), beginning a new stage of community-led development.

The [Apache Incubator project record](https://incubator.apache.org/projects/seata.html) tracks this milestone and the project's incubation progress.

</Milestone>
</HistoryTimeline>
