import { PageLayout } from "@/app/components/PageLayout";
import { HelpPage } from "@/app/components/HelpPage";

const faqs = [
  {
    q: "Are Veloura diamonds ethically sourced?",
    a: "Yes. Every diamond and gemstone is responsibly sourced with full traceability. We are Responsible Jewellery Council certified.",
  },
  {
    q: "Can I customize a piece?",
    a: "Many pieces can be customized with different metals, chain lengths, and stone options. Contact our concierge for bespoke requests.",
  },
  {
    q: "Do you offer ring resizing?",
    a: "Complimentary resizing is available within 90 days of purchase for eligible ring styles. Visit any Veloura boutique or contact us.",
  },
  {
    q: "What is included with my purchase?",
    a: "Every piece arrives in exclusive Veloura packaging with a certificate of authenticity, care guide, and lifetime warranty card.",
  },
  {
    q: "How do I track my order?",
    a: "You will receive a tracking number via email once your order ships. You can also view order status in your account.",
  },
];

export const metadata = { title: "FAQ | Veloura" };

export default function FAQPage() {
  return (
    <PageLayout>
      <HelpPage
        title="Frequently Asked Questions"
        subtitle="Answers to our most common questions."
      >
        {faqs.map((faq) => (
          <div
            key={faq.q}
            className="border-b border-charcoal/10 pb-6 last:border-0"
          >
            <h2 className="font-serif text-lg text-bronze">{faq.q}</h2>
            <p className="mt-2">{faq.a}</p>
          </div>
        ))}
      </HelpPage>
    </PageLayout>
  );
}
