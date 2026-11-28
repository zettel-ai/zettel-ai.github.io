import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "../_components/Footer";
import { TopNav } from "../_components/TopNav";

export const metadata: Metadata = {
  title: "Zettel Wedding | Zettel Ops",
  description:
    "Zettel Wedding is a shared wedding to-do list that reads the emails and files you choose and suggests tasks, each linked to where it came from.",
};

export default function WeddingPage() {
  return (
    <>
      <TopNav />
      <main className="flex-grow bg-background pt-20">
        <section className="border-b border-outline-variant bg-surface-container-lowest">
          <div className="mx-auto max-w-7xl px-6 py-14 md:py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
              Zettel Wedding
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-on-background md:text-5xl">
              A shared wedding to-do list that reads your vendor emails for you
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-on-surface-variant">
              Zettel Wedding is a mobile app for couples planning a wedding.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-14 text-base leading-7 text-on-surface-variant">
          <h2 className="text-2xl font-semibold text-on-background">
            What it does
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              You and your partner share one task list for the wedding.
            </li>
            <li>
              If you choose, Wedding reads the Gmail label and the Google Drive
              files you pick. It suggests tasks and due dates from them, such as
              &ldquo;Pay the venue balance by May 12&rdquo;.
            </li>
            <li>
              Every suggestion links to the email or file it came from. Nothing
              is added to your list until one of you accepts it, and you can
              edit it first.
            </li>
            <li>
              Wedding only reads. It never sends, changes or deletes your email
              or files.
            </li>
          </ul>

          <h2 className="mt-10 text-2xl font-semibold text-on-background">
            Availability
          </h2>
          <p className="mt-4">
            Wedding is in a small private pilot and is not in the app stores
            yet.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-on-background">
            Privacy
          </h2>
          <p className="mt-4">
            Read the{" "}
            <Link href="/wedding/privacy" className="text-primary underline">
              Zettel Wedding privacy policy
            </Link>{" "}
            for what Wedding reads, where it is kept and how to delete it.
            Questions:{" "}
            <a href="mailto:zettel.ops@gmail.com" className="text-primary underline">
              zettel.ops@gmail.com
            </a>
            .
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
