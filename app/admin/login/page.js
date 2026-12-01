import LoginForm from '../../../components/admin/LoginForm';

export default function LoginPage() {
  return (
    <main className="admin-login">
      <div className="admin-card">
        <p className="kicker">Animot Việt Nam</p>
        <h1>Admin</h1>
        <LoginForm />
      </div>
    </main>
  );
}
