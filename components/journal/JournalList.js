'use client';

import { Children, useState } from 'react';

// Filter buttons by business above the list of posts. The posts are server-rendered;
// this only hides the ones that do not match. `postBusinesses[i]` is the business of the i-th post.
export default function JournalList({ filters, allLabel, label, children, postBusinesses }) {
  const [active, setActive] = useState('');
  const used = filters.filter((f) => postBusinesses.includes(f.slug));
  const items = Children.toArray(children);

  return (
    <div className="journal-list">
      {used.length > 1 && (
        <div className="journal-filters" role="group" aria-label={label}>
          {[{ slug: '', title: allLabel }, ...used].map((f) => (
            <button key={f.slug || 'all'} type="button" aria-pressed={active === f.slug} onClick={() => setActive(f.slug)}>
              {f.title}
            </button>
          ))}
        </div>
      )}
      <div className="journal-grid journal-grid-page">
        {items.map((child, i) => (
          <div key={child.key ?? i} className="journal-item" hidden={Boolean(active) && postBusinesses[i] !== active}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
