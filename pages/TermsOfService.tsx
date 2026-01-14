
import React from 'react';

const TermsOfService: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="container mx-auto px-6 pt-40 pb-20 max-w-4xl">
      <button onClick={onBack} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors">
        <i className="fa-solid fa-arrow-left"></i> Back to Home
      </button>
      <div className="glass p-8 md:p-12 rounded-[2rem] border-white/5">
        <h1 className="text-4xl font-black text-white mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none text-gray-400 space-y-6 leading-relaxed">
          <p>By using QuartzExchange, you agree to the following terms. Failure to comply may result in a permanent ban from our services.</p>
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Exchange Finality</h2>
            <p>All exchanges are final. Once funds have been sent to the wallet/account provided in the ticket, we cannot reverse the transaction.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. No Chargebacks</h2>
            <p>Any attempt to chargeback or reverse a payment after receiving your crypto/funds will result in your details being added to global blacklists and reported to Discord Safety.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Manual Verification</h2>
            <p>We reserve the right to decline any exchange for any reason. We may request proof of funds or ownership to prevent money laundering.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Impersonation</h2>
            <p>We are not responsible for losses incurred by dealing with individuals outside of our official Discord tickets. Always verify the moderator's role.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
