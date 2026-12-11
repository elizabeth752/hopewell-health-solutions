// Inline citations (Recovery Reach blog format). Hand-authored posts keep a numbered `sources` list; this adds a
// superscript number right after the sentence each source supports, without changing any words. The anchors live in
// src/data/citations.json: { "<slug>": [{ "n": 1, "after": "exact text the number follows" }] }. An anchor that is not
// found exactly in a paragraph or list item is skipped, so a later copy edit can never break the page.
const mark = (n) => `<sup class="cite"><a href="#src-${n}" aria-label="Source ${n}">${n}</a></sup>`;

export function citeSections(sections, anchors = [], sourceCount = 0) {
  const out = (sections || []).map((s) => ({ ...s, blocks: (s.blocks || []).map((b) => (b.ul ? { ...b, ul: [...b.ul] } : { ...b })) }));
  const placed = new Set();
  for (const { n, after } of anchors) {
    if (!after || n < 1 || n > sourceCount) continue;
    let done = false;
    for (const s of out) {
      for (const b of s.blocks) {
        if (b.p && b.p.includes(after)) { b.p = insert(b.p, after, n); done = true; }
        else if (b.ul) {
          const i = b.ul.findIndex((li) => li.includes(after));
          if (i >= 0) { b.ul[i] = insert(b.ul[i], after, n); done = true; }
        }
        if (done) break;
      }
      if (done) break;
    }
    if (done) placed.add(n);
  }
  return { sections: out, cited: placed };
}

// Puts the number after the first occurrence of `after`; numbers that land on the same spot stay in order.
function insert(html, after, n) {
  const at = html.indexOf(after) + after.length;
  let end = at;
  const rest = html.slice(at);
  const prev = rest.match(/^(?:<sup class="cite">.*?<\/sup>)+/);
  if (prev) end += prev[0].length;
  return html.slice(0, end) + mark(n) + html.slice(end);
}
