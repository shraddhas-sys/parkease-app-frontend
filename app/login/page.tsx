import AuthShell from "@/app/components/AuthShell";
import LoginForm from "@/app/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthShell mode="login">
      <LoginForm />
    </AuthShell>
  );
}
