import { Suspense } from "react";
import { PageLayout } from "../components/PageLayout";
import { ShopContent } from "./ShopContent";

export const metadata = {
  title: "Shop | Veloura",
  description: "Browse Veloura's fine jewelry collection.",
};

export default function ShopPage() {
  return (
    <PageLayout>
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center text-taupe">
            Loading...
          </div>
        }
      >
        <ShopContent />
      </Suspense>
    </PageLayout>
  );
}
