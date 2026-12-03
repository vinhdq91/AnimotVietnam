// The 404 page, for addresses that match no page, such as /abc or /en/abc.
// It does not use the [lang] layout, so it brings its own fonts and styles
// and speaks both languages.
import Link from 'next/link';
import Logo from '../components/Logo';
import { fontVariables } from '../lib/fonts';
import { company } from '../lib/content';
import './globals.css';

export const metadata = {
  title: 'Không tìm thấy trang | Page not found | Animot',
};

export default function GlobalNotFound() {
  return (
    <html lang="vi" className={fontVariables} suppressHydrationWarning>
      <body>
        <main className="not-found">
          <div className="blob blob-not-found" aria-hidden="true" />
          <div className="container not-found-inner">
            <Logo href="/" src={company.logo} />
            <p className="kicker not-found-code">404</p>
            <h1 className="section-title">Trang này chưa có câu chuyện</h1>
            <p>Trang bạn tìm không tồn tại hoặc đã được chuyển đi.</p>
            <p lang="en">This page doesn’t exist, or it has moved.</p>
            <div className="not-found-actions">
              <Link className="btn btn-primary" href="/">
                Về trang chủ
              </Link>
              <Link className="btn btn-outline" href="/en" lang="en" hrefLang="en">
                English homepage
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
