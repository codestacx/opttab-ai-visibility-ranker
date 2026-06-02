import { Suspense } from "react";
import { EcommerceDashboard } from "@/components/dashboard/EcommerceDashboard";

export default function EcommerceIndexPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface-primary p-6 text-sm text-text-secondary">
          Loading ecommerce visibility dashboard...
        </div>
      }
    >
      <EcommerceDashboard />
    </Suspense>
  );
}
