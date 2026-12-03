'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { addBlock, deleteBlock, moveBlock, setBlockVisible } from '../../app/admin/actions';

// The blocks of a story page or journal post: open, move, show/hide, delete, add.
// `parent` is 'business:<slug>' or 'post:<id>'; `editBase` is where a block opens.
export default function BlockList({ parent, editBase, blocks, types }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState('');
  const [newType, setNewType] = useState(types[0].type);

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

  return (
    <div className={`admin-blocks ${pending ? 'is-pending' : ''}`}>
      {blocks.length === 0 && <p className="admin-muted">No blocks yet. The page only shows the top part.</p>}
      <ol className="admin-list">
        {blocks.map((block, i) => (
          <li key={block.id} className={block.visible ? '' : 'is-hidden'}>
            <div className="admin-block-row">
              <Link href={`${editBase}/${block.id}`} className="admin-block-main">
                <span className="admin-tag">{block.typeName}</span>
                <span>{block.summary}</span>
                {!block.visible && <span className="admin-tag is-warn">Hidden</span>}
              </Link>
              <div className="admin-block-tools">
                <button type="button" aria-label="Move up" disabled={pending || i === 0} onClick={() => run(() => moveBlock(block.id, 'up'))}>
                  ↑
                </button>
                <button
                  type="button"
                  aria-label="Move down"
                  disabled={pending || i === blocks.length - 1}
                  onClick={() => run(() => moveBlock(block.id, 'down'))}
                >
                  ↓
                </button>
                <button type="button" disabled={pending} onClick={() => run(() => setBlockVisible(block.id, !block.visible))}>
                  {block.visible ? 'Hide' : 'Show'}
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
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="admin-add-block">
        <label className="admin-field">
          <span>Add a block</span>
          <select value={newType} onChange={(e) => setNewType(e.target.value)}>
            {types.map(({ type, name }) => (
              <option key={type} value={type}>
                {name}
              </option>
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
    </div>
  );
}
