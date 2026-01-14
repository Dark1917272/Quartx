
import React from 'react';

const RatesPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const rates = [
    {
      title: 'INR Exchanges',
      icon: 'fa-solid fa-building-columns', // More professional icon for banking/INR
      color: 'text-emerald-400',
      items: [
        { label: 'INR ➜ Crypto', value: '93.00₹ / $' },
        { label: 'Crypto ➜ INR', value: '92.50₹ / $' }
      ]
    },
    {
      title: 'PayPal Exchanges',
      icon: 'fa-brands fa-paypal',
      color: 'text-blue-400',
      items: [
        { label: 'PayPal ➜ Crypto', value: '5.0% Fee' },
        { label: 'Crypto ➜ PayPal', value: '0% Fee' }
      ]
    },
    {
      title: 'Crypto Exchanges',
      icon: 'fa-solid fa-shuffle',
      color: 'text-orange-400',
      items: [
        { label: 'Crypto ➜ Crypto', value: '2.0% + Network Fee' }
      ]
    }
  ];

  return (
    <div className="container mx-auto px-6 pt-40 pb-20 max-w-5xl">
      <button onClick={onBack} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors">
        <i className="fa-solid fa-arrow-left"></i> Back to Home
      </button>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-white mb-4">Official Exchange Rates</h1>
        <p className="text-gray-400">Real-time market rates for secure peer-to-peer exchanges.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {rates.map((rate, idx) => (
          <div key={idx} className="glass p-8 rounded-[2rem] border-white/5 flex flex-col items-center text-center group hover:border-blue-500/30 transition-all">
            <div className={`w-16 h-16 bg-white/5 ${rate.color} rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-xl group-hover:scale-110 transition-transform`}>
              <i className={rate.icon}></i>
            </div>
            <h3 className="text-2xl font-bold text-white mb-6">{rate.title}</h3>
            <div className="w-full space-y-4">
              {rate.items.map((item, i) => (
                <div key={i} className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
                  <div className="text-xs text-gray-500 uppercase font-bold mb-1 tracking-wider">{item.label}</div>
                  <div className="text-xl font-black text-white">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 glass p-6 rounded-2xl border-white/5 text-center">
        <p className="text-sm text-gray-500">
          <i className="fa-solid fa-circle-info mr-2"></i>
          Rates are subject to market volatility. Final rate is locked only when the ticket is processed by staff.
        </p>
      </div>
    </div>
  );
};

export default RatesPage;
