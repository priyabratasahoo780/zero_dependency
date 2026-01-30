import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register | Zero Dependency",
  description: "Create a new account to get started.",
};

export default function Register() {
  return (
    <main>
      <h1>Register Page</h1>
      <p>Create a new account to get started.</p>
    </main>
  );
}
