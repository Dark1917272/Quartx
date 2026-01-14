
import React from 'react';

const PrivacyPolicy: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="container mx-auto px-6 pt-40 pb-20 max-w-4xl">
      <button onClick={onBack} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors">
        <i className="fa-solid fa-arrow-left"></i> Back to Home
      </button>
      <div className="glass p-8 md:p-12 rounded-[2rem] border-white/5">
        <h1 className="text-4xl font-black text-white mb-8">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none text-gray-400 space-y-6 leading-relaxed">
          <p>Last updated: October 2023</p>
          <p>At QuartzExchange, your privacy is paramount. Because we operate primarily through Discord, our data collection is minimal and transparent.</p>
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Discord User IDs (UID) for transaction history.</li>
              <li>Ticket communication logs (retained for 30 days for safety).</li>
              <li>Transaction receipts provided by you.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Data</h2>
            <p>We only use your information to facilitate exchanges, resolve disputes, and prevent fraudulent activities within our community.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Data Retention</h2>
            <p>Ticket logs are automatically deleted from our internal storage every 30 days unless involved in an active dispute or chargeback claim.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
