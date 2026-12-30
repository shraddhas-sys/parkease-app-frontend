import AuthShell from "@/app/components/AuthShell";
import RegisterForm from "@/app/components/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthShell mode="register">
      <RegisterForm />
    </AuthShell>
  );
}
