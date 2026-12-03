import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Platform terms governing verified Vedic Pandit bookings, daily 6:00 AM – 8:00 AM flower subscriptions, and consecrated Samagri delivery on Mits Sadhana.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsConditions() {
  return (
    <LegalPageShell
      badge="Platform Agreement"
      title="Terms and Conditions"
      subtitle="Clear terms governing Pandit bookings, morning flower deliveries, and Samagri orders on Mits Sadhana."
      updatedLabel="Last Updated: November 2026"
    >
      <div className="space-y-8 text-base sm:text-lg text-[#4A2511] leading-relaxed">
        <p>
          Welcome to Mits Sadhana. By accessing our website, app, and using our services, you agree to be bound by these Terms and Conditions. Please read them carefully.
        </p>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">1. Services Offered</h2>
          <p>
            Mits Sadhana provides a platform to book verified Pandits for poojas, and a marketplace to order pooja samagri and daily spiritual needs. We aim to ensure quality while connecting devotees with independent verified Pandits and Malis on the platform.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">2. User Responsibilities</h2>
          <p>
            You must be at least 18 years old to book services. You agree to provide accurate location, contact, and payment information. You are strictly prohibited from using the platform for any illegal or unauthorized purpose.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">3. Pricing and Payments</h2>
          <p>
            Pricing for services and products is clearly shown prior to checkout. All online payments processed via our payment partners (Razorpay) are encrypted and verified. In case of Cash on Delivery, payment must be handed over in full to our delivery partner.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">4. Disclaimer of Warranties</h2>
          <p>
            Our services are provided on an &quot;as is&quot; and &quot;as available&quot; basis. While we strive to ensure timely delivery and spiritual satisfaction, Mits Sadhana does not guarantee that services will be completely free of interruptions due to weather, traffic, or unforeseen events.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">5. Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts in Palghar, Maharashtra, India.
          </p>
        </section>
      </div>
    </LegalPageShell>
  );
}
