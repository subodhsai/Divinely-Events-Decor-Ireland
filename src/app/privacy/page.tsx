import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Divinely Events Decor Ireland collects and uses the information you share in an enquiry.",
};

const a = "underline decoration-gold underline-offset-4 transition-colors hover:text-gold-deep";

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="display mt-14 text-[1.9rem] text-charcoal">{children}</h2>;
}

export default function Privacy() {
  return (
    <>
      <header className="border-b border-hairline bg-ivory">
        <div className="mx-auto flex h-20 max-w-[1100px] items-center justify-between px-6 sm:px-10">
          <Link href="/" scroll={false} className="flex items-center gap-3" aria-label={`${SITE.short} — home`}>
            <Image src="/images/logo-monogram.png" alt="" width={447} height={559} className="h-10 w-auto" />
            <span className="display text-2xl">
              Divinely <span className="display-italic">Events</span>
            </span>
          </Link>
          <Link href="/" scroll={false} className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-charcoal">
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden /> Back to home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[760px] px-6 pb-32 pt-20 sm:px-10 sm:pt-28">
        <h1 className="display text-[clamp(2.8rem,7vw,5rem)] text-charcoal">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted">Last updated: October 2026</p>

        <div className="mt-12 space-y-5 text-muted">
          <p>
            Divinely Events Decor Ireland (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) respects your
            privacy. This policy explains what personal information we collect when you contact us or fill in one of
            our forms, including forms on Facebook and Instagram, and how we use it.
          </p>

          <H>1. Who we are</H>
          <p>Divinely Events Decor Ireland is a wedding and event styling business serving all of Ireland.</p>
          <p>
            Email:{" "}
            <a className={a} href={SITE.emailHref}>
              {SITE.email}
            </a>
            <br />
            Phone:{" "}
            <a className={a} href={SITE.phoneHref}>
              {SITE.phone}
            </a>
          </p>

          <H>2. What information we collect</H>
          <p>When you fill in an enquiry form or contact us, we may collect:</p>
          <ul className="list-disc space-y-2 pl-6 marker:text-gold">
            <li>Your name and your partner&rsquo;s name</li>
            <li>Email address and phone number</li>
            <li>Wedding or event date</li>
            <li>Venue or county</li>
            <li>Expected number of guests</li>
            <li>Estimated décor budget</li>
            <li>Any other details you choose to share about your event</li>
          </ul>

          <H>3. How we use your information</H>
          <p>We use your information only to:</p>
          <ul className="list-disc space-y-2 pl-6 marker:text-gold">
            <li>Reply to your enquiry and send you a quote</li>
            <li>Plan and deliver the styling for your event if you book with us</li>
            <li>Contact you about your booking</li>
          </ul>
          <p>
            We do not sell or rent your information to anyone, and we do not use it for unrelated marketing without
            your permission.
          </p>

          <H>4. Legal basis</H>
          <p>
            We process your information because you asked us to contact you about our services (taking steps before
            entering into a contract), and, where you book with us, to carry out that contract.
          </p>

          <H>5. Who we share it with</H>
          <p>
            We only share your information with trusted services we use to run our business, such as email and booking
            tools, and only as needed to reply to you or deliver your event. If you contact us through a Facebook or
            Instagram form, Meta processes that information under its own privacy policy.
          </p>

          <H>6. How long we keep it</H>
          <p>
            If you do not book with us, we delete your enquiry details within 12 months. If you book, we keep your
            details for as long as needed for the booking and for our legal and accounting obligations.
          </p>

          <H>7. Your rights</H>
          <p>
            Under the GDPR you have the right to ask for a copy of your information, ask us to correct it or delete it,
            object to how we use it, or withdraw your consent at any time. To do this, email{" "}
            <a className={a} href={SITE.emailHref}>
              {SITE.email}
            </a>
            .
          </p>
          <p>
            You also have the right to complain to the Data Protection Commission in Ireland (
            <a className={a} href="https://www.dataprotection.ie" target="_blank" rel="noopener noreferrer">
              www.dataprotection.ie
            </a>
            ).
          </p>

          <H>8. Changes</H>
          <p>We may update this policy from time to time. The latest version will always be on this page.</p>

          <H>9. Contact</H>
          <p>
            If you have any questions about this policy, please contact us at{" "}
            <a className={a} href={SITE.emailHref}>
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </main>

      <footer className="border-t border-hairline bg-ivory py-8 text-center text-sm text-muted">
        &copy; 2026 {SITE.name}. All rights reserved.
      </footer>
    </>
  );
}
