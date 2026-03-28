import LoginForm from "@/components/auth/LoginForm";
import React, { Suspense } from "react";

export default function page() {
  return (
    <div className="flex justify-center items-center">
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}
