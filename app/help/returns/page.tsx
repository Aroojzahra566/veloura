import { PageLayout } from "@/app/components/PageLayout";
import { HelpPage } from "@/app/components/HelpPage";

export const metadata = { title: "Returns | Veloura" };

export default function ReturnsPage() {
  return (
    <PageLayout>
      <HelpPage
        title="Returns"
        subtitle="Hassle-free returns within 30 days of delivery."
      >
        <p>
          We want you to love your Veloura piece. If you are not completely
          satisfied, you may return unworn items within 30 days of delivery for
          a full refund or exchange.
        </p>
        <h2 className="font-serif text-xl text-bronze">How to Return</h2>
        <p>
          Contact our concierge team at concierge@veloura.com to initiate a
          return. We will provide a prepaid shipping label and guide you through
          the process.
        </p>
        <h2 className="font-serif text-xl text-bronze">Return Conditions</h2>
        <p>
          Items must be returned in their original packaging with all
          certificates and tags attached. Custom or engraved pieces are
          final sale.
        </p>
        <h2 className="font-serif text-xl text-bronze">Refunds</h2>
        <p>
          Refunds are processed within 5–7 business days after we receive and
          inspect your return. The refund will be issued to your original
          payment method.
        </p>
      </HelpPage>
    </PageLayout>
  );
}
