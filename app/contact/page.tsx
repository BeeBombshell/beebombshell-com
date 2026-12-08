import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Bhavya Verma about developer tools, product engineering, and writing.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="w-full max-w-3xl mx-auto px-5 sm:px-8 py-12 space-y-5">
      <h1 className="text-4xl tracking-tight text-halo">Contact</h1>
      <p>BeeBombshell is the personal portfolio of Bhavya Verma, a product engineer focused on developer experience. For hiring, collaboration, or questions about a project or article, email <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      <p>For a role or project inquiry, include what you are building, who it serves, and the kind of help you need. For feedback on an article, include the link and the passage or example you are referring to.</p>
      <p>For a bug report or feature request about an open-source project, follow the repository link from its <Link className="underline" href="/work">case study</Link> and use the project’s issue tracker if available. If you would like a reply to a portfolio message, use email and include a return address.</p>
    </article>
  );
}
