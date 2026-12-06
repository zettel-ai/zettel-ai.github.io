import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Footer } from "../../_components/Footer";
import { TopNav } from "../../_components/TopNav";

export const metadata: Metadata = {
  title: "Zettel Wedding Privacy Policy | Zettel Ops",
  description:
    "What Zettel Wedding reads from Gmail and Google Drive, how it is used, where it is kept, and how to delete it.",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h2 className="mt-10 text-2xl font-semibold text-on-background">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </>
  );
}

const link = "text-primary underline";

export default function WeddingPrivacyPage() {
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
              Privacy policy
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-on-surface-variant">
              Last updated 6 December 2026.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-14 text-base leading-7 text-on-surface-variant">
          <p>
            Zettel Wedding (&ldquo;Wedding&rdquo;) is a planning app for couples,
            run by Zettel Ops. It reads the wedding emails and files you choose
            and suggests tasks and due dates, each linked to where it came from.
            Questions or requests:{" "}
            <a href="mailto:zettel.ops@gmail.com" className={link}>
              zettel.ops@gmail.com
            </a>
            .
          </p>

          <Section title="What Wedding reads">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Gmail</strong>. Wedding reads the content only of
                messages under the Gmail label you pick in its settings. To
                notice new or changed mail, it checks the IDs and labels of your
                mailbox&rsquo;s recent changes, never their content. Connecting
                Gmail asks Google for its &ldquo;Read, compose, and send emails
                from your Gmail account&rdquo; permission, because adding a
                label to an email needs it. Wedding uses that permission only
                to add labels, as described next. It never sends, deletes or
                edits email.
              </li>
              <li>
                <strong>Find wedding emails for me</strong>, off unless you
                turn it on in Settings. While it is on, Wedding reads who each
                email is from, who it is to and its subject line, for mail from
                the period you choose (at most a year back) and for new mail. It
                does not open those emails. Emails that are clearly about your
                wedding get your chosen label and a second label, &ldquo;Zettel
                Wedding Tag&rdquo;, so you can see what Wedding added. From then
                on they are read and used like emails you label yourself.
                Wedding does not keep the sender, recipients or subject of
                emails it leaves unlabelled. Turning it off stops it; labels it
                added stay until you remove them in Gmail, and removing the
                label from an email there stops Wedding using that email.
              </li>
              <li>
                <strong>Google Drive</strong>, only the files you choose in
                Google&rsquo;s file picker. It cannot see your other files.
              </li>
              <li>
                <strong>What you enter</strong>: your email address for sign-in,
                your wedding&rsquo;s details, tasks and tags, and whether you
                accept or decline each suggestion.
              </li>
            </ul>
          </Section>

          <Section title="How Wedding uses it">
            <p>
              To provide Wedding&rsquo;s features to you and your partner: to
              build a private planning memory from your chosen emails and files,
              to suggest tasks and dates with links to their sources, to sign
              you in, and to send the notifications you turn on.
            </p>
            <p>
              We do not sell your data, use it for advertising, or let people
              read it, except with your permission, to keep the service secure,
              or where the law requires it.
            </p>
            <p>
              Zettel Wedding&rsquo;s use and transfer of information received from
              Google APIs to any other app will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className={link}
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements. Data from Gmail and
              Google Drive is never used to train generalized AI models.
            </p>
            <p>
              <strong>With your separate consent.</strong> Settings has a
              Learning consent, which is off unless you accept it. If you
              accept, Wedding may use what you do in the app (the tasks you add,
              your edits, which suggestions you accept or decline, and the dates
              you set) to improve Wedding for all couples, including by training
              AI models. It never uses the content of your email or files, or
              text Wedding made from them, for this. You can withdraw it in
              Settings at any time. Withdrawing stops future use, but a model
              already trained cannot be guaranteed to forget what it learned.
            </p>
          </Section>

          <Section title="Shared with your partner">
            <p>
              A wedding workspace is shared. The partner you invite sees its
              tasks and suggestions, including links to the emails and files
              each suggestion cites.
            </p>
          </Section>

          <Section title="Services that process it for us">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Amazon Web Services</strong> (United States) runs the app
                and stores your account, tasks and suggestions, and the text of
                the emails and files Wedding has read.
              </li>
              <li>
                <strong>Neo4j Aura</strong>, hosted on Google Cloud in Belgium,
                stores the planning memory built from that text.
              </li>
              <li>
                <strong>Anthropic</strong> reads email and file text to pick out
                wedding facts and to write suggestions. When Find wedding
                emails for me is on, it also receives who each email is from
                (for mail you sent, who it is to) and its subject line, to judge
                whether the email is about your wedding.
              </li>
              <li>
                <strong>OpenAI</strong> turns short pieces of that text into
                search vectors.
              </li>
              <li>
                <strong>Nango</strong> holds the Google access you grant and
                passes Wedding&rsquo;s requests to Google.
              </li>
              <li>
                <strong>Expo</strong>, with Apple and Google, delivers
                notifications.
              </li>
            </ul>
            <p>
              Each receives only what its part needs. Data is encrypted in
              transit and at rest.
            </p>
          </Section>

          <Section title="Keeping and deleting it">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Wedding keeps your data while your wedding workspace exists.
              </li>
              <li>
                When you remove a Gmail label or a Drive file in Settings,
                Wedding stops reading it and removes the planning memory built
                from it. The text it stored stays in your workspace until you
                disconnect Google or delete the workspace.
              </li>
              <li>
                When you disconnect Google in Settings, Wedding deletes the
                email and file text it stored from that account and the memory
                built from it. Tasks you already accepted stay on your list;
                suggestions not yet reviewed stay until the next refresh
                replaces them.
              </li>
              <li>
                Deleting the wedding workspace in Settings deletes everything in
                it.
              </li>
              <li>
                You can also remove Wedding&rsquo;s Google access at any time at{" "}
                <a href="https://myaccount.google.com/permissions" className={link}>
                  myaccount.google.com/permissions
                </a>
                .
              </li>
              <li>
                To ask for a copy or for deletion by email, write to{" "}
                <a href="mailto:zettel.ops@gmail.com" className={link}>
                  zettel.ops@gmail.com
                </a>
                .
              </li>
            </ul>
          </Section>

          <Section title="Children">
            <p>Wedding is not intended for anyone under 18.</p>
          </Section>

          <Section title="Changes">
            <p>
              We will post any change to this policy on this page and update the
              date at the top.
            </p>
          </Section>
        </section>
      </main>
      <Footer />
    </>
  );
}
