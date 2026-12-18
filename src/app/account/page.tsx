import type { Metadata } from "next";
import Link from "next/link";
import { AccountPanel } from "@/components/account-panel";

export const metadata: Metadata = {
  title: "Your account",
  description: "Sign in and sync your Apex Archive game progress.",
};

export default function AccountPage() {
  return (
    <main className="page-width account-page">
      <div className="page-intro">
        <p className="eyebrow">THE PADDOCK / YOUR PROFILE</p>
        <h1>Your archive, your lap times.</h1>
        <p>
          Your progress stays in this browser by default. Sign in to keep
          your personal bests in sync across devices.
        </p>
      </div>
      <AccountPanel />
      <p className="account-backlink"><Link href="/games">Back to the games room ↗</Link></p>
    </main>
  );
}
