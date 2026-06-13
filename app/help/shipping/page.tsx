import { PageLayout } from "@/app/components/PageLayout";
import { HelpPage } from "@/app/components/HelpPage";

export const metadata = { title: "Shipping & Delivery | Veloura" };

export default function ShippingPage() {
  return (
    <PageLayout>
      <HelpPage
        title="Shipping & Delivery"
        subtitle="Complimentary worldwide shipping on every Veloura order."
      >
        <p>
          All orders are shipped complimentary via insured express delivery.
          Standard delivery arrives within 3–5 business days domestically and
          5–10 business days internationally.
        </p>
        <h2 className="font-serif text-xl text-bronze">Express Shipping</h2>
        <p>
          Need your piece sooner? Express next-day delivery is available at
          checkout for domestic orders placed before 2 PM EST.
        </p>
        <h2 className="font-serif text-xl text-bronze">Order Tracking</h2>
        <p>
          Once your order ships, you will receive a tracking number via email.
          Track your package in real time through our delivery partner portal.
        </p>
        <h2 className="font-serif text-xl text-bronze">International Orders</h2>
        <p>
          Veloura ships to over 40 countries. Duties and taxes may apply
          depending on your destination and are the responsibility of the
          recipient.
        </p>
      </HelpPage>
    </PageLayout>
  );
}
