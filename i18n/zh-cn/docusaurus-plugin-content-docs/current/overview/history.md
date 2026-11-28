---
title: 发展历史
keywords: [Seata, 发展历史, Fescar]
description: 回顾 Seata 从分布式事务中间件到开源项目，再到进入 Apache 孵化器的重要里程碑。
hide_table_of_contents: true
---

import HistoryTimeline, {Milestone} from '@site/src/components/HistoryTimeline';

# 项目历史

Seata 起源于电商、支付和物流场景中的分布式事务实践。以下里程碑记录了它从内部中间件走向开源社区，再到进入 Apache 孵化器的发展历程。

<HistoryTimeline>
<Milestone date="2007 年" dateTime="2007" id="transaction-roots" title="分布式事务技术的起点">

阿里巴巴和蚂蚁集团开始研发内部的分布式事务中间件，解决跨业务系统的数据一致性问题。相关项目包括 TXC（Taobao Transaction Constructor）和 XTS（eXtended Transaction Service）。

</Milestone>
<Milestone date="2013 年" dateTime="2013" id="cloud-services" title="从内部系统走向云服务">

分布式事务技术开始通过云服务面向企业客户提供：GTS（Global Transaction Service）在阿里云发布，DTX（Distributed Transaction-eXtended）在金融云发布。

</Milestone>
<Milestone date="2019 年 1 月" dateTime="2019-01" id="fescar-open-source" title="Fescar 正式开源">

阿里巴巴将项目以 Fescar（Fast & Easy Commit and Rollback）之名开源，开发者可以使用项目并参与贡献。

</Milestone>
<Milestone date="2019 年 4 月" dateTime="2019-04" id="seata-community" title="更名 Seata，拓展社区">

蚂蚁集团数据中间件团队加入社区。Fescar 更名为 Seata（Simple Extensible Autonomous Transaction Architecture），代码仓库从 GitHub 的 Alibaba 组织迁移至独立的 Seata 组织，推动社区向更加开放、中立的方向发展。

</Milestone>
<Milestone date="2019 年 12 月" dateTime="2019-12" id="first-ga-release" title="发布 Seata 1.0.0 GA">

社区发布 Seata 1.0.0 GA，这是项目首个正式可用版本（General Availability）。

</Milestone>
<Milestone date="2023 年 10 月 29 日" dateTime="2023-10-29" id="apache-incubator" title="进入 Apache 孵化器">

阿里巴巴和蚂蚁集团捐赠 Seata 后，项目正式进入 Apache 软件基金会（ASF）旗下的 Apache 孵化器，开启由社区驱动发展的新阶段。

[Apache 孵化器项目记录](https://incubator.apache.org/projects/seata.html)记载了这一里程碑及项目的孵化进展。

</Milestone>
</HistoryTimeline>
