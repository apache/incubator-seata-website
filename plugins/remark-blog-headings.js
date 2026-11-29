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

// Run before Docusaurus generates heading IDs and the table of contents.
module.exports = function blogHeadings() {
  return (tree) => {
    const headings = [];
    function collect(node) {
      if (node.type === 'heading') headings.push(node);
      node.children?.forEach(collect);
    }
    collect(tree);

    // Docusaurus removes an initial H1 as the content title. Leave it intact
    // for that pass, then place the remaining sections below the page title.
    const sections = headings[0]?.depth === 1 ? headings.slice(1) : headings;
    if (sections.length === 0) return;
    const offset = 2 - Math.min(...sections.map((heading) => heading.depth));
    sections.forEach((heading) => {
      heading.depth = Math.min(6, heading.depth + offset);
    });
  };
};
