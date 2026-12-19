'use client';

/* eslint-disable @next/next/no-img-element */
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { moveBusiness } from '../../app/admin/actions';

// The products on the first Admin screen: open one, or change their order.
export default function ProductList({ products }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState('');

  const move = (slug, direction) => {
    setMessage('');
    start(async () => {
      try {
        const result = await moveBusiness(slug, direction);
        if (!result.ok) setMessage(result.message);
      } catch (error) {
        if (String(error?.digest).startsWith('NEXT_')) throw error; // login page
        setMessage('Something went wrong. Check your connection and try again.');
      }
    });
  };

  return (
    <div className={pending ? 'is-pending' : ''}>
      <ol className="admin-list">
        {products.map((product, i) => (
          <li key={product.slug}>
            <div className="admin-block-row">
              <Link href={`/admin/businesses/${product.slug}`} className="admin-block-main">
                <span className="admin-thumb">{product.cover && <img src={product.cover} alt="" />}</span>
                <span className="admin-row-text">
                  <strong>{product.title}</strong>
                  <small>{i === 0 ? 'Big box on the homepage' : 'Small box on the homepage'}</small>
                </span>
                {!product.published && <span className="admin-tag is-off">Hidden</span>}
                {product.issues.map((issue) => (
                  <span key={issue} className="admin-tag is-warn">
                    {issue}
                  </span>
                ))}
              </Link>
              <div className="admin-block-tools">
                <button type="button" aria-label={`Move ${product.title} up`} disabled={pending || i === 0} onClick={() => move(product.slug, 'up')}>
                  ↑
                </button>
                <button
                  type="button"
                  aria-label={`Move ${product.title} down`}
                  disabled={pending || i === products.length - 1}
                  onClick={() => move(product.slug, 'down')}
                >
                  ↓
                </button>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="admin-message is-error" role="alert">
        {message}
      </p>
    </div>
  );
}
