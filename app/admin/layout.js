import { fontVariables } from '../../lib/fonts';
import '../globals.css';
import './admin.css';

// Admin has its own root layout: no website header or footer, hidden from Google.
export const metadata = {
  title: 'Admin | Animot',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="admin">{children}</body>
    </html>
  );
}
