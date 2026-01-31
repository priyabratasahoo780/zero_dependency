import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forget Password | Zero Dependency",
  description: "Reset your account password.",
};

export default function ForgetPassword() {
  return (
    <main>
      <h1>Forget Password Page</h1>
      <p>Reset your account password.</p>
    </main>
  );
}
