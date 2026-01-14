
import React, { useState, useEffect } from 'react';
import Snowfall from './components/Snowfall';
import Navbar from './components/Navbar';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import SafetyGuide from './pages/SafetyGuide';
import ModeratorList from './pages/ModeratorList';
import RatesPage from './pages/RatesPage';
import VouchesPage, { vouchesData } from './pages/VouchesPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms' | 'safety' | 'mods' | 'rates' | 'vouches'>('home');
  const DISCORD_LINK = "https://discord.gg/quartzexch";
  const LOGO_URL = "https://i.ibb.co/xSVjRcGh/06-E01-B9-E-8793-456-C-A012-1-EE26006-F894.png";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case 'privacy': return <PrivacyPolicy onBack={() => setCurrentPage('home')} />;
      case 'terms': return <TermsOfService onBack={() => setCurrentPage('home')} />;
      case 'safety': return <SafetyGuide onBack={() => setCurrentPage('home')} />;
      case 'mods': return <ModeratorList onBack={() => setCurrentPage('home')} />;
      case 'rates': return <RatesPage onBack={() => setCurrentPage('home')} />;
      case 'vouches': return <VouchesPage onBack={() => setCurrentPage('home')} />;
      default: return (
        <>
          {/* Hero Section */}
          <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
            <div className="container mx-auto text-center">
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-300 font-semibold text-sm animate-pulse">
                ✨ Trusted by 300+ members
              </div>
              <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter text-white">
                Quartz<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Exchange</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                Experience the gold standard in Discord-based asset swapping. 
                Secure, manual, and blazingly fast manual verification.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="group px-8 py-4 bg-white text-slate-950 rounded-2xl flex items-center gap-3 shadow-2xl hover:scale-105 transition-all">
                  <i className="fa-brands fa-discord text-2xl"></i>
                  <div className="text-left leading-none">
                    <span className="text-[10px] uppercase block opacity-70">Join Today</span>
                    <span className="text-lg font-extrabold">Official Server</span>
                  </div>
                </a>
                <button onClick={() => setCurrentPage('rates')} className="px-8 py-4 bg-slate-800/50 text-white border border-slate-700 rounded-2xl font-bold hover:bg-slate-800 transition-all">
                  View Live Rates
                </button>
              </div>
            </div>
          </section>

          {/* Statistics Bar */}
          <section className="py-12 border-y border-white/5 bg-slate-900/30">
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { label: 'Completed Deals', val: '100+' },
                  { label: 'Active Members', val: '300+' },
                  { label: 'Avg. Completion', val: '5 Mins' },
                  { label: 'Trusted Staff', val: '10+' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl md:text-4xl font-black text-white mb-1">{stat.val}</div>
                    <div className="text-xs md:text-sm text-gray-500 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Recent Vouches Section */}
          <section className="py-32 overflow-hidden">
            <div className="container mx-auto px-6">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">Recent Vouches</h2>
                  <p className="text-gray-400">Real feedback from our Discord community.</p>
                </div>
                <button onClick={() => setCurrentPage('vouches')} className="text-blue-400 font-bold hover:text-blue-300 transition-colors flex items-center gap-2">
                  See All <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vouchesData.slice(0, 3).map((vouch, i) => (
                  <div key={i} className="glass p-6 rounded-3xl border-white/5 flex flex-col h-full hover:border-blue-500/20 transition-all group">
                    <div className="flex items-center gap-3 mb-4">
                      <img src={vouch.avatar} alt={vouch.user} className="w-10 h-10 rounded-full border border-white/10" />
                      <div>
                        <div className="text-white font-bold text-sm flex items-center gap-2">
                          {vouch.user}
                          <span className="px-1 py-0.5 bg-blue-500/20 text-blue-400 text-[8px] font-black rounded">{vouch.badge}</span>
                        </div>
                        <div className="text-gray-500 text-[10px]">{vouch.date}</div>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm italic line-clamp-3 mb-4 flex-1">"{vouch.content}"</p>
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-green-400 text-xs font-bold">
                        <i className="fa-solid fa-circle-check"></i> Verified deal
                      </div>
                      <div className="text-[10px] text-gray-600 font-bold uppercase tracking-tighter">
                        {vouch.reactions} Reactions
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="py-32">
            <div className="container mx-auto px-6">
              <div className="text-center mb-20">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">How it works</h2>
                <p className="text-gray-400">The most secure exchange process in the industry.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                {/* Connector Line (Desktop) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -translate-y-1/2"></div>
                
                {[
                  { step: '01', title: 'Open a Ticket', desc: 'Join our Discord and head to the #create-ticket channel. Select your exchange type.', icon: 'fa-ticket' },
                  { step: '02', title: 'Consult Staff', desc: 'Provide your exchange details. Our staff will lock in the current live rate for you.', icon: 'fa-comments' },
                  { step: '03', title: 'Swift Exchange', desc: 'Follow the provided instructions. Once verified, your funds are sent immediately.', icon: 'fa-bolt' },
                ].map((item, i) => (
                  <div key={i} className="relative z-10 glass p-10 rounded-[2.5rem] border-white/5 text-center group hover:-translate-y-2 transition-transform">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-8 shadow-[0_0_30px_rgba(37,99,235,0.4)]">
                      <i className={`fa-solid ${item.icon}`}></i>
                    </div>
                    <div className="text-blue-500 font-bold text-sm mb-2 uppercase tracking-tighter">Step {item.step}</div>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Detailed About Section */}
          <section className="py-32 bg-[#070b14]/50">
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                <div className="relative order-2 md:order-1">
                  <div className="p-4 glass rounded-[2.5rem] border-white/5 shadow-2xl">
                     <div className="aspect-square bg-gradient-to-br from-blue-900/40 to-slate-900 rounded-[2rem] flex items-center justify-center p-12 overflow-hidden">
                        <img 
                          src={LOGO_URL} 
                          alt="Quartz Logo" 
                          className="w-full h-auto floating drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                        />
                     </div>
                  </div>
                  {/* Floating Badge */}
                  <div className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl border-blue-500/30 animate-bounce">
                    <div className="text-3xl font-black text-white">100%</div>
                    <div className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Manual Safety</div>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">Engineered for <span className="text-blue-500">Maximum</span> Security.</h2>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    At QuartzExchange, we believe automation is the enemy of security in high-value swaps. Every single transaction is hand-reviewed by a dedicated staff member to ensure no logs are leaked, no bots are exploited, and your privacy remains absolute.
                  </p>
                  <div className="space-y-4">
                    {[
                      'End-to-End Discord Encryption',
                      'Manual Fund Verification',
                      'No Automated Logs or Databases',
                      'Elite Middleman Certified',
                    ].map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 text-white font-medium">
                        <div className="w-5 h-5 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center text-[10px]">
                          <i className="fa-solid fa-check"></i>
                        </div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-32">
            <div className="container mx-auto px-6">
              <div className="glass p-12 md:p-20 rounded-[3rem] border-blue-500/20 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-blue-600/5 -z-10"></div>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">Ready to swap?</h2>
                <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto font-light">
                  Join the most trusted exchange community on Discord today. Secure your assets with the pros.
                </p>
                <a href={DISCORD_LINK} className="inline-flex items-center gap-4 px-12 py-6 bg-white text-slate-950 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-2xl">
                  <i className="fa-brands fa-discord"></i>
                  Join Official Server
                </a>
              </div>
            </div>
          </section>
        </>
      );
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0f172a] text-gray-100 selection:bg-blue-500 selection:text-white">
      <Snowfall />
      <div className="blue-glow -top-20 -left-20 opacity-30"></div>
      <div className="blue-glow bottom-0 right-0 opacity-20"></div>

      <Navbar onHome={() => setCurrentPage('home')} onNavigate={(page) => setCurrentPage(page as any)} />

      <main className="content-layer">
        {renderContent()}

        {/* Unified Footer */}
        <footer className="py-20 bg-[#070b14] border-t border-white/5 relative">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-8 cursor-pointer" onClick={() => setCurrentPage('home')}>
                  <img src={LOGO_URL} alt="Quartz Logo" className="w-10 h-10 rounded-full border border-white/10 shadow-[0_0_10px_rgba(59,130,246,0.3)]" />
                  <span className="text-2xl font-bold tracking-tight text-white">Quartz<span className="text-blue-500">Exchange</span></span>
                </div>
                <p className="text-gray-500 max-w-sm text-lg leading-relaxed">
                  The elite destination for manual cryptocurrency exchanges. Safe, private, and always human.
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Platform</h4>
                <ul className="space-y-4 text-gray-500">
                  <li><button onClick={() => setCurrentPage('rates')} className="hover:text-blue-400 transition-colors">Exchange Rates</button></li>
                  <li><button onClick={() => setCurrentPage('vouches')} className="hover:text-blue-400 transition-colors">Vouches</button></li>
                  <li><button onClick={() => setCurrentPage('safety')} className="hover:text-blue-400 transition-colors">Safety Guide</button></li>
                  <li><a href={DISCORD_LINK} className="hover:text-blue-400 transition-colors">Discord Community</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Resources</h4>
                <ul className="space-y-4 text-gray-500">
                  <li><button onClick={() => setCurrentPage('mods')} className="hover:text-blue-400 transition-colors">Moderator List</button></li>
                  <li><button onClick={() => setCurrentPage('terms')} className="hover:text-blue-400 transition-colors">Terms of Service</button></li>
                  <li><button onClick={() => setCurrentPage('privacy')} className="hover:text-blue-400 transition-colors">Privacy Policy</button></li>
                </ul>
              </div>
            </div>
            <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-gray-600 text-sm font-medium">© 2026 QuartzExchange. Secure Peer-to-Peer Trading.</p>
              <div className="flex gap-8 text-2xl text-gray-600">
                <a href={DISCORD_LINK} className="hover:text-blue-400 transition-all"><i className="fa-brands fa-discord"></i></a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
