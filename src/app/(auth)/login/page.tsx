import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Zero Dependency",
  description: "Sign in to access your account.",
};

export default function Login() {
  return (
    <main className="p-6 space-y-2">
      <h1>Login Page</h1>
      <p>Sign in to access your account.</p>
    </main>
  );
}
