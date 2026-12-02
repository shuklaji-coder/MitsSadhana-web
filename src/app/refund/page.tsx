import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';
import { SUPPORT_EMAIL } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Cancellation and Refund Policy',
  description:
    'Transparent cancellation windows, subscription pause rules, and 5–7 business day Razorpay refund policy for Mits Sadhana.',
  alternates: {
    canonical: '/refund',
  },
};

export default function RefundPolicy() {
  return (
    <LegalPageShell
      badge="Customer Assurance"
      title="Cancellation and Refund Policy"
      subtitle="Transparent cancellation rules for express orders, verified Pandit bookings, and monthly flower subscriptions."
      updatedLabel="Last Updated: November 2026"
    >
      <div className="space-y-8 text-base sm:text-lg text-[#4A2511] leading-relaxed">
        <p>
          At Mits Sadhana, we strive to ensure absolute satisfaction with our pooja services, samagri delivery, and subscriptions. Because our items are perishable (like fresh flowers) and services are time-bound, the following policies apply:
        </p>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">1. Order Cancellation</h2>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>
              <strong>Express Delivery Orders:</strong> Can be cancelled before dispatch by our delivery partners.
            </li>
            <li>
              <strong>Pandit Bookings:</strong> Can be cancelled up to 24 hours before the scheduled pooja time for a full refund. Cancellations made less than 24 hours prior may be subject to a 50% cancellation fee.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">2. Refunds for Failed or Missing Items</h2>
          <p>
            If an item in your order is missing, damaged upon arrival, or fundamentally incorrect, please report it to our support team within 2 hours of delivery. Authorized refunds are processed back to the original payment method (via Razorpay) within 5–7 business days.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">3. Subscriptions</h2>
          <p>
            Monthly delivery subscriptions can be paused or cancelled from the app at any time. Unused pause days automatically extend your subscription end date.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">4. Non-Refundable Services</h2>
          <p>
            Completed poojas and successfully delivered perishable items (flowers, prasad) are strictly non-refundable.
          </p>
        </section>

        <section className="p-6 rounded-2xl bg-[#FFF8EE] border border-[#F2D3A8]">
          <h2 className="font-serif text-xl font-bold text-[#240B03] mb-2">5. How to Request a Refund</h2>
          <p className="text-sm sm:text-base">
            Email us at <strong className="text-[#E85D04]">{SUPPORT_EMAIL}</strong> with your Order ID, or use the Help &amp; Support section within the mobile app.
          </p>
        </section>
      </div>
    </LegalPageShell>
  );
}
