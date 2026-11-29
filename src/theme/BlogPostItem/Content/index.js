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

import React from 'react';
import clsx from 'clsx';
import {useBlogPost} from '@docusaurus/theme-common/internal';
import OriginalContent from '@theme-original/BlogPostItem/Content';
import TOCCollapsible from '@theme/TOCCollapsible';

export default function BlogPostContent(props) {
  const {isBlogPostPage, metadata, toc} = useBlogPost();
  const {frontMatter} = metadata;

  if (!isBlogPostPage) {
    return (
      <OriginalContent {...props} className={clsx(props.className, 'seata-blog-summary')}>
        <p>{metadata.description}</p>
      </OriginalContent>
    );
  }

  return (
    <>
      {!frontMatter.hide_table_of_contents && toc.length > 0 && (
        <TOCCollapsible
          className="seata-blog-mobile-toc"
          toc={toc}
          minHeadingLevel={frontMatter.toc_min_heading_level}
          maxHeadingLevel={frontMatter.toc_max_heading_level}
        />
      )}
      <OriginalContent {...props} className={clsx(props.className, 'seata-blog-prose')} />
    </>
  );
}
