import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { config } from "@/content/site";

export const metadata: Metadata = { title: "Delete your account", description: "How to delete your Renyou account and your data, what is deleted and when, and what is kept.", alternates: { canonical: "/delete-account" } };

export default function DeleteAccount() {
  return (
    <div className="page wrap">
      <PageHead eyebrow="Your account" title="Delete your account" lead="You can delete your Renyou account and your data at any time. Here is how, and what happens next." />
      <div className="prose rv">
        <h2 className="q">In the app</h2>
        <ul>
          <li>Open Renyou and go to Settings.</li>
          <li>Open Danger zone and choose Delete account.</li>
          <li>Confirm with the code we send to your mobile number.</li>
        </ul>
        <h2 className="q">If you can't open the app</h2>
        <p>Write to <a className="link" href={`mailto:${config.supportEmail}?subject=Delete%20my%20Renyou%20account`}>{config.supportEmail}</a> from the email on your account, or with the mobile number you signed up with. We'll confirm it's you before we delete anything.</p>
        <h2 className="q">What is deleted, and when</h2>
        <p>Your profile, photos, selfie, matches and chats are deleted within 30 days of your request.</p>
        <h2 className="q">What we keep, and why</h2>
        <p>We keep the few records the law asks us to keep, such as payment records and reports about safety, for the time set out in our Data Retention Schedule. They are not used for anything else.</p>
      </div>
    </div>
  );
}
