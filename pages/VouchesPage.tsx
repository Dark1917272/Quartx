
import React from 'react';

// Using Pixel Art or Abstract styles for a clean, non-gendered look
const getAvatar = (name: string) => `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(name)}&backgroundColor=0f172a,334155,1e293b`;

export const vouchesData = [
  {
    user: 'Float',
    badge: 'SWAP',
    date: '01/11/2026 4:36 PM',
    content: '+rep 1438845084538769431 Exchange • PP TO CRYPTO [2.8$]',
    avatar: getAvatar('Float'),
    reactions: 2
  },
  {
    user: '! Nino',
    badge: 'MRKT',
    date: '01/08/2026 3:42 PM',
    content: '+rep 1438845084538769431 | Legit Exchange [10€] PP TO Crypto',
    avatar: getAvatar('Nino'),
    reactions: 5
  },
  {
    user: 'surya',
    badge: 'STAR',
    date: '01/09/2026 9:55 PM',
    content: '+rep 1438845084538769431 Exchange • LTC TO UPI [1.68$]',
    avatar: getAvatar('surya'),
    reactions: 1
  },
  {
    user: 'Meow',
    badge: 'VOUCH',
    date: '01/12/2026 10:19 PM',
    content: '+rep 1416083074306932777 Exchange • Crypto ➜ INR [0.56$]',
    avatar: getAvatar('Meow'),
    reactions: 3
  },
  {
    user: 'Kopper | 20$',
    badge: 'LEGIT',
    date: 'Yesterday at 8:37 PM',
    content: '+rep 1431269075736330351 Exchange • INR ➜ Crypto [2.00$]',
    avatar: getAvatar('Kopper'),
    reactions: 2
  },
  {
    user: 'UNFAV GAME',
    badge: 'TRUSTED',
    date: 'Yesterday at 8:50 PM',
    content: '+rep 1080157380102340709 Exchange • INR ➜ LTC [1.00$] [Fampay to Crypto]',
    avatar: getAvatar('Unfav'),
    reactions: 2
  }
];

const VouchesPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="container mx-auto px-6 pt-40 pb-20 max-w-4xl">
      <button onClick={onBack} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors">
        <i className="fa-solid fa-arrow-left"></i> Back to Home
      </button>
      
      <div className="glass p-8 md:p-12 rounded-[2rem] border-white/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-white mb-2">Community Vouches</h1>
            <p className="text-gray-400">Real-time feedback from our successful exchangers.</p>
          </div>
          <div className="flex items-center gap-4 bg-blue-500/10 border border-blue-500/20 px-6 py-3 rounded-2xl">
            <div className="text-center">
              <div className="text-xl font-black text-blue-400">300+</div>
              <div className="text-[10px] uppercase font-bold text-blue-300/60 tracking-widest">Total Rep</div>
            </div>
            <div className="w-px h-8 bg-blue-500/20"></div>
            <div className="text-center">
              <div className="text-xl font-black text-green-400">100%</div>
              <div className="text-[10px] uppercase font-bold text-green-300/60 tracking-widest">Success</div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {vouchesData.map((vouch, idx) => (
            <div key={idx} className="group relative flex gap-4 p-6 bg-slate-900/40 rounded-2xl border border-white/5 hover:border-blue-500/20 transition-all">
              <div className="shrink-0">
                <div className="relative">
                   <img src={vouch.avatar} alt={vouch.user} className="w-12 h-12 rounded-xl bg-slate-800 border border-white/10 p-1" />
                   <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-[#070b14] rounded-full"></div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-bold text-white hover:underline cursor-pointer">{vouch.user}</span>
                  <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-400 text-[9px] font-black rounded uppercase flex items-center gap-1">
                    <i className="fa-solid fa-shield-check text-[7px]"></i> {vouch.badge}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">{vouch.date}</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4 break-words font-medium">
                  {vouch.content}
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-xs font-bold transition-transform hover:scale-105">
                    <i className="fa-solid fa-circle-check"></i>
                    <span>{vouch.reactions}</span>
                  </div>
                  <div className="w-6 h-6 flex items-center justify-center rounded-lg bg-white/5 text-gray-500 text-xs hover:bg-white/10 transition-colors">
                    <i className="fa-regular fa-face-smile"></i>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="https://discord.gg/quartzexch" target="_blank" className="inline-block px-8 py-4 bg-blue-600/10 border border-blue-500/20 text-blue-400 rounded-2xl font-bold hover:bg-blue-600 hover:text-white transition-all">
            Join Discord to see more vouches
          </a>
        </div>
      </div>
    </div>
  );
};

export default VouchesPage;
