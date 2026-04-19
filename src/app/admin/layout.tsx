import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Zap } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { brand } from "@/lib/brand";
import { SignOutButton } from "@/components/SignOutButton";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/memberships", label: "Memberships" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/trials", label: "Trials" },
  { href: "/admin/messages", label: "Messages" },
];

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-iron-50">
      <header className="border-b border-iron-100 bg-white">
        <div className="container-wide flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-iron-900 text-brand-400">
                <Zap className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg uppercase tracking-wide text-iron-900">
                {brand.shortName} Admin
              </span>
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-iron-700 hover:bg-iron-50 hover:text-brand-600"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-iron-500 sm:block">
              {session.user.email}
            </span>
            <SignOutButton>Sign out</SignOutButton>
          </div>
        </div>
        <nav className="container-wide flex overflow-x-auto border-t border-iron-100 md:hidden">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="whitespace-nowrap px-3 py-3 text-xs font-medium text-iron-700 hover:text-brand-600"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="container-wide py-8">{children}</main>
    </div>
  );
}
