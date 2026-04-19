"use client";

import type { ReactNode } from "react";
import { signOut } from "next-auth/react";

export function SignOutButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/admin/login" })}
      className="inline-flex items-center gap-1 rounded-full border border-iron-200 px-3 py-1.5 text-xs font-semibold text-iron-700 transition hover:border-brand-300 hover:text-brand-600"
    >
      {children}
    </button>
  );
}
