import { PageLayout } from "@/app/components/PageLayout";
import { HelpPage } from "@/app/components/HelpPage";

export const metadata = { title: "Care Guide | Veloura" };

export default function CareGuidePage() {
  return (
    <PageLayout>
      <HelpPage
        title="Care Guide"
        subtitle="Preserve the brilliance of your Veloura jewelry for generations."
      >
        <h2 className="font-serif text-xl text-bronze">Daily Care</h2>
        <p>
          Put your jewelry on last when getting ready, after applying perfume,
          lotion, or cosmetics. Remove pieces before swimming, exercising, or
          sleeping.
        </p>
        <h2 className="font-serif text-xl text-bronze">Cleaning</h2>
        <p>
          Gently clean with a soft, lint-free cloth. For a deeper clean, soak in
          warm water with mild soap for a few minutes, then pat dry. Avoid harsh
          chemicals and ultrasonic cleaners on delicate settings.
        </p>
        <h2 className="font-serif text-xl text-bronze">Storage</h2>
        <p>
          Store each piece separately in its Veloura pouch or a soft-lined
          jewelry box to prevent scratching. Keep away from direct sunlight and
          humidity.
        </p>
        <h2 className="font-serif text-xl text-bronze">Professional Servicing</h2>
        <p>
          We recommend an annual inspection at a Veloura boutique or authorized
          partner to check prong settings and restore polish. Complimentary
          cleaning is available for all Veloura pieces.
        </p>
      </HelpPage>
    </PageLayout>
  );
}
