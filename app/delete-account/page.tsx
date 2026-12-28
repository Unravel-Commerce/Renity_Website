import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import SectionWrapper from "../../components/ui/SectionWrapper";
import ContactForm from "../../components/sections/ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Delete your account",
  description:
    "How to delete your Renity account and data, in the app or by asking Unravel AS.",
  path: "/delete-account",
});

export default function DeleteAccountPage() {
  return (
    <SectionWrapper background="light" className="flex-1">
      <div className="mx-auto max-w-3xl px-4 sm:px-0">
        <h1 className="text-3xl font-bold text-renity-text sm:text-4xl lg:text-5xl">
          Delete your Renity account
        </h1>
        <p className="mt-4 text-renity-text-secondary">
          Renity is made by Unravel AS. You can delete your account and its data
          yourself in the app, or ask us to do it with the form below.
        </p>

        <article className="legal-prose mt-10">
          <section>
            <h2>Ask us to delete it</h2>
            <p>
              Fill out the form using the{" "}
              <strong>email address of your Renity account</strong>. We may
              reply to that address to check that the request is yours. We
              delete the account within 30 days.
            </p>
            <div className="mt-6">
              <ContactForm
                defaultSubject="Delete my Renity account"
                defaultMessage="Please delete my Renity account and the data that belongs to it."
              />
            </div>
          </section>
          <section>
            <h2>Or delete it in the app</h2>
            <p>
              Open Renity, go to <strong>Settings</strong> and tap{" "}
              <strong>Delete Account</strong>. It is deleted right away.
            </p>
          </section>
          <section>
            <h2>Cancel your subscription first</h2>
            <p>
              Deleting your account does not cancel a paid subscription. Cancel
              it in your App Store or Google Play subscription settings, or the
              store will keep charging you.
            </p>
          </section>
          <section>
            <h2>What is deleted</h2>
            <ul>
              <li>Your login, email address, profile and photo</li>
              <li>Your recipes, recipe photos and private shopping lists</li>
              <li>Your household, if you are its admin</li>
            </ul>
          </section>
          <section>
            <h2>What can remain</h2>
            <ul>
              <li>
                Shopping lists you shared stay with a household that continues
                without you.
              </li>
              <li>
                Copies of your recipes that other people saved stay with them,
                without your name or photos.
              </li>
              <li>
                Apple, Google and our subscription partner keep purchase records
                under their own rules.
              </li>
              <li>
                A little may remain briefly in backups, or where the law
                requires it.
              </li>
            </ul>
          </section>
        </article>
      </div>
    </SectionWrapper>
  );
}
