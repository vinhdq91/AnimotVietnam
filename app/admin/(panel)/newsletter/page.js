import SubscriberList from '../../../../components/admin/SubscriberList';
import { requireUser } from '../../../../lib/admin/auth';

export default async function NewsletterPage() {
  const { supabase } = await requireUser();
  const { data, error } = await supabase
    .from('newsletter_subscribers')
    .select('id, email, lang, created_at')
    .order('created_at', { ascending: false });
  if (error) throw error;

  return (
    <>
      <h1>Newsletter</h1>
      <p className="admin-muted">
        People who signed up in the website footer. Download the list to send emails with your own email tool.
      </p>
      <p>
        <a className="btn btn-primary btn-small" href="/admin/newsletter/export" download>
          Download list (CSV)
        </a>
      </p>
      <SubscriberList rows={data.map((row) => ({ ...row, date: row.created_at.slice(0, 10) }))} />
    </>
  );
}
