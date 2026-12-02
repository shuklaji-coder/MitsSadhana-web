import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';
import { SUPPORT_EMAIL } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read how Mits Sadhana collects, secures, and uses only essential delivery, Pandit booking, and Razorpay payment details.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPolicy() {
  return (
    <LegalPageShell
      badge="Legal & Privacy Compliance"
      title="Privacy Policy"
      subtitle="How Mits Sadhana collects, protects, and uses only the information required to deliver your spiritual services."
      updatedLabel="Last Updated: November 2026"
    >
      <div className="space-y-8 text-base sm:text-lg text-[#4A2511] leading-relaxed">
        <p>
          Mits Sadhana (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by Mits Sadhana when you use our website and mobile applications.
        </p>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as your name, email address, phone number, physical address (for daily needs/puja delivery), and payment details when you use our services.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">2. How We Use Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Facilitate your bookings for Pandits and pooja materials.</li>
            <li>Process your payments securely via our payment partners (e.g., Razorpay).</li>
            <li>Communicate with you about your orders, subscriptions, and services.</li>
            <li>Improve, personalize, and expand our platform&apos;s functionality.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">3. Information Sharing</h2>
          <p>
            We share your information with trusted third parties strictly to fulfill services. For example: delivery partners (Malis) will see your address and contact details; payment gateways (Razorpay) will securely process your payment details. We do not sell your personal data to third parties.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mb-3">4. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your data. All payment transactions are encrypted and processed by RBI-approved payment gateways.
          </p>
        </section>

        <section className="p-6 rounded-2xl bg-[#FFF8EE] border border-[#F2D3A8]">
          <h2 className="font-serif text-xl font-bold text-[#240B03] mb-2">5. Contact Us</h2>
          <p className="text-sm sm:text-base">
            If you have any questions or concerns about this Privacy Policy, please contact us at:{' '}
            <strong className="text-[#E85D04]">{SUPPORT_EMAIL}</strong>.
          </p>
        </section>
      </div>
    </LegalPageShell>
  );
}
