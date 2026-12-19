'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { addBlock, deleteBlock, moveBlock, setBlockVisible } from '../../app/admin/actions';

// The blocks of a product page or journal post: open, move, show/hide, delete, add.
// `parent` is 'business:<slug>' or 'post:<id>'; `editBase` is where a block opens;
// `groups` are the kinds that can be added. Hidden blocks are folded away below the list.
export default function BlockList({ parent, editBase, blocks, groups }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState('');
  const [newType, setNewType] = useState(groups[0].types[0].type);

  const shown = blocks.filter((block) => block.visible);
  const hidden = blocks.filter((block) => !block.visible);

  function run(task) {
    setMessage('');
    start(async () => {
      try {
        const result = await task();
        if (result && result.ok === false) setMessage(result.message);
      } catch (error) {
        if (String(error?.digest).startsWith('NEXT_')) throw error; // login page or new block
        setMessage('Something went wrong. Check your connection and try again.');
      }
    });
  }

  const row = (block, i, list) => (
    <li key={block.id}>
      <div className="admin-block-row">
        <Link href={`${editBase}/${block.id}`} className="admin-block-main">
          <span className="admin-row-text">
            <strong>{block.summary}</strong>
            <small>{block.typeName}</small>
          </span>
          {block.visible &&
            block.issues.map((issue) => (
              <span key={issue} className="admin-tag is-warn">
                {issue}
              </span>
            ))}
        </Link>
        <div className="admin-block-tools">
          {block.visible ? (
            <>
              <button type="button" aria-label="Move up" disabled={pending || i === 0} onClick={() => run(() => moveBlock(block.id, 'up'))}>
                ↑
              </button>
              <button
                type="button"
                aria-label="Move down"
                disabled={pending || i === list.length - 1}
                onClick={() => run(() => moveBlock(block.id, 'down'))}
              >
                ↓
              </button>
              <button type="button" disabled={pending} onClick={() => run(() => setBlockVisible(block.id, false))}>
                Hide
              </button>
            </>
          ) : (
            <>
              <button type="button" disabled={pending} onClick={() => run(() => setBlockVisible(block.id, true))}>
                Show
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => {
                  if (window.confirm(`Delete this block?\n\n${block.summary}\n\nThis cannot be undone.`)) run(() => deleteBlock(block.id));
                }}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );

  return (
    <div className={`admin-blocks ${pending ? 'is-pending' : ''}`}>
      {shown.length === 0 && <p className="admin-muted">Nothing here yet. The page only shows its top part.</p>}
      <ol className="admin-list">{shown.map(row)}</ol>

      <div className="admin-add-block">
        <label className="admin-field">
          <span>Add to this page</span>
          <select value={newType} onChange={(e) => setNewType(e.target.value)}>
            {groups.map((group) => (
              <optgroup key={group.name} label={group.name}>
                {group.types.map(({ type, name }) => (
                  <option key={type} value={type}>
                    {name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <button type="button" className="btn btn-outline btn-small" disabled={pending} onClick={() => run(() => addBlock(parent, newType))}>
          Add
        </button>
      </div>
      <p className="admin-message is-error" role="alert">
        {message}
      </p>

      {hidden.length > 0 && (
        <details className="admin-hidden">
          <summary>Hidden ({hidden.length}): not on the website</summary>
          <p className="admin-muted">Kept in case you need them again. To delete a block for good, hide it first.</p>
          <ol className="admin-list">{hidden.map(row)}</ol>
        </details>
      )}
    </div>
  );
}
