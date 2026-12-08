import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How BeeBombshell handles messages, browser storage, and external services.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="w-full max-w-3xl mx-auto px-5 sm:px-8 py-12 space-y-5">
      <h1 className="text-4xl tracking-tight text-halo">Privacy</h1>
      <p>BeeBombshell is Bhavya Verma’s personal portfolio. You can read the portfolio and articles without creating an account. Your browser can store your theme preference and a daily message counter on your device.</p>
      <h2 className="text-xl">Messages</h2>
      <p>When you use Ping, the site receives the message you submit. The server may forward the message to a configured delivery service or log it when no delivery service is configured. Leave personal or confidential information out of Ping messages. If you contact Bhavya by email, your email address and message are available to reply to your inquiry.</p>
      <h2 className="text-xl">External services</h2>
      <p>The portfolio links to external sites for bookings, code repositories, and social profiles. Some pages also load external media, such as the Spotify image. Those services handle requests under their own privacy policies.</p>
      <p>For a question about how the portfolio handles your information, use the email address on the <Link className="underline" href="/contact">contact page</Link>.</p>
    </article>
  );
}
