import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';
import { SUPPORT_EMAIL } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Account Deletion & Data Privacy',
  description:
    'Delete your Mits Sadhana account and personal data instantaneously inside the app or via direct support request.',
  alternates: {
    canonical: '/delete-account',
  },
};

export default function DeleteAccountPage() {
  return (
    <LegalPageShell
      badge="Google Play Data Safety"
      title="Account Deletion & Data Privacy"
      subtitle="Erase your personal data instantaneously inside the Mits Sadhana app or submit a direct deletion request."
    >
      <div className="space-y-6 text-[#4A2511]">
        <p className="text-base leading-relaxed">
          In accordance with Google Play Store policies and our commitment to user data privacy, Mits Sadhana provides users with full autonomy over their personal data.
        </p>

        <section className="bg-[#FFF8EE] p-6 rounded-2xl border border-[#F2D3A8]">
          <h2 className="font-serif text-lg font-bold text-[#240B03] mb-3">
            Option 1: In-App Instant Deletion
          </h2>
          <ol className="list-decimal list-inside text-sm space-y-2 text-[#5E3A22]">
            <li>Open the <strong>Mits Sadhana</strong> application on your mobile device.</li>
            <li>Navigate to <strong>Settings</strong> (via the Gear icon in Home or Profile).</li>
            <li>Scroll to <strong>Account Management</strong>.</li>
            <li>Tap <strong>Delete Account &amp; Data</strong> and confirm your request.</li>
          </ol>
          <p className="text-xs text-[#7A4D2A] mt-3">
            Your profile, delivery addresses, karma points, and notification tokens will be immediately detached and erased.
          </p>
        </section>

        <section className="bg-[#FFF8EE] p-6 rounded-2xl border border-[#F2D3A8]">
          <h2 className="font-serif text-lg font-bold text-[#240B03] mb-3">
            Option 2: Request via Support Email
          </h2>
          <p className="text-sm mb-3">
            If you have uninstalled the app or cannot access your account, request full data removal from your registered email address or mention your registered phone number:
          </p>
          <div className="bg-white p-4 rounded-xl border border-[#F2D3A8] text-sm font-mono text-[#240B03]">
            To: <strong className="text-[#E85D04]">{SUPPORT_EMAIL}</strong>
            <br />
            Subject: <strong>Account &amp; Data Deletion Request - Mits Sadhana</strong>
            <br />
            Body: Please specify your registered Phone Number or Google Email.
          </div>
          <p className="text-xs text-[#7A4D2A] mt-3">
            Our Data Protection team processes all requests within 7 business days.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-lg font-bold text-[#240B03] mb-2">Data Retention Policy</h2>
          <p className="text-sm leading-relaxed">
            Upon account deletion, personal identifiers (name, phone number, physical address, profile photo) are immediately erased. Financial invoices for past completed transactions may be retained in archival form for statutory tax and accounting obligations under Indian taxation laws.
          </p>
        </section>
      </div>
    </LegalPageShell>
  );
}
