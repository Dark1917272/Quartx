
import React from 'react';

const moderators = [
  { name: 'axy.ex0h', role: 'Main Owner', status: 'Online', color: 'text-red-500', icon: 'fa-crown' },
  { name: 'nobita_nobi.dev', role: 'Founder', status: 'Online', color: 'text-blue-400', icon: 'fa-code' },
  { name: 'rixzler._.', role: 'Founder', status: 'Online', color: 'text-blue-400', icon: 'fa-gem' },
  { name: 'bobydevx', role: 'Founder', status: 'Online', color: 'text-blue-400', icon: 'fa-rocket' },
  { name: 'krishna.backup', role: 'Admin', status: 'Online', color: 'text-purple-400', icon: 'fa-user-tie' },
  { name: 'zenox.main', role: 'Exchanger', status: 'Online', color: 'text-green-400', icon: 'fa-money-bill-transfer' },
  { name: 'spitexay.sol', role: 'Moderator', status: 'Online', color: 'text-yellow-400', icon: 'fa-handshake-angle' },
  { name: 'flashdevansh', role: 'Exchanger', status: 'Online', color: 'text-green-400', icon: 'fa-bolt' },
  { name: '4ftc', role: 'Exchanger', status: 'Online', color: 'text-green-400', icon: 'fa-coins' },
  { name: '_Kurokami', role: 'Exchanger', status: 'Online', color: 'text-green-400', icon: 'fa-ghost' },
  { name: 'balajiwafers', role: 'Exchanger', status: 'Online', color: 'text-green-400', icon: 'fa-cookie' },
];

const ModeratorList: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="container mx-auto px-6 pt-40 pb-20 max-w-4xl">
      <button onClick={onBack} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors">
        <i className="fa-solid fa-arrow-left"></i> Back to Home
      </button>
      <div className="glass p-8 md:p-12 rounded-[2rem] border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-black text-white mb-2">Official Staff Team</h1>
            <p className="text-gray-400">The core team behind QuartzExchange. Verify IDs carefully.</p>
          </div>
          <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl">
            <span className="text-xs text-blue-300 font-bold uppercase tracking-widest italic">Updated Real-time</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {moderators.map((mod, idx) => (
            <div key={idx} className="flex items-center justify-between p-5 bg-slate-900/40 rounded-2xl border border-white/5 hover:border-white/10 transition-colors group">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-xl border border-white/5 group-hover:scale-110 transition-transform ${mod.color.replace('text-', 'bg-').replace('-400', '-500/10').replace('-500', '-500/10')}`}>
                  <i className={`fa-solid ${mod.icon} ${mod.color}`}></i>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg leading-tight">{mod.name}</h3>
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded bg-white/5 ${mod.color}`}>{mod.role}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-[10px] font-bold uppercase text-green-400 tracking-tighter">
                    {mod.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-red-500/5 border border-red-500/10 rounded-2xl">
          <p className="text-sm text-red-400/80 flex gap-3">
            <i className="fa-solid fa-triangle-exclamation mt-1"></i>
            <span><strong>Security Alert:</strong> Anyone not listed on this page claiming to be QuartzExchange staff is a scammer. Always check the Discord User ID (UID) before sending any assets.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ModeratorList;
