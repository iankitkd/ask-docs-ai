"use client";

import { SignupForm } from "@/components/auth/signup-form";
import AppLogo from "@/components/shared/app-logo";

export default function SignupPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <AppLogo />
        <SignupForm />
      </div>
    </div>
  );
}
