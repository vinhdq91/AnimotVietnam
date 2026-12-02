import { requireUser } from '../../../../lib/admin/auth';

// Newsletter list as a CSV file that opens correctly in Excel (Vietnamese included).
export async function GET() {
  const { supabase } = await requireUser();
  const { data, error } = await supabase
    .from('newsletter_subscribers')
    .select('email, lang, created_at')
    .order('created_at', { ascending: true });
  if (error) return new Response('Could not load the list. Please try again.', { status: 500 });

  // Stops spreadsheet apps from treating a value as a formula
  const cell = (value) => {
    const text = String(value ?? '');
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const lines = [['email', 'language', 'signed_up'], ...data.map((row) => [row.email, row.lang, row.created_at.slice(0, 10)])];
  const csv = '﻿' + lines.map((line) => line.map(cell).join(',')).join('\r\n') + '\r\n';

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="animot-newsletter.csv"',
      'Cache-Control': 'private, no-store',
    },
  });
}
