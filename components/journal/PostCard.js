import Link from 'next/link';
import Photo from '../Photo';
import { ArrowIcon } from '../Icons';
import { localePath } from '../../lib/i18n';

// One post in a list: photo, label, date, title, intro
export default function PostCard({ post, lang, readMore, showExcerpt = true }) {
  return (
    <Link href={localePath(lang, `/journal/${post.slug}`)} className="journal-card reveal">
      <Photo src={post.image} alt={post.title} crop={post.imageCrop} className="journal-photo" sizes="(max-width: 900px) 100vw, 33vw" />
      <p className="kicker">
        {post.kicker}
        {post.dateText && <span className="post-date"> · {post.dateText}</span>}
      </p>
      <h3>{post.title}</h3>
      {showExcerpt && post.excerpt && <p className="journal-card-excerpt">{post.excerpt}</p>}
      <span className="text-link">
        {readMore} <ArrowIcon />
      </span>
    </Link>
  );
}
