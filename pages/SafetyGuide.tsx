
import React from 'react';

const SafetyGuide: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="container mx-auto px-6 pt-40 pb-20 max-w-4xl">
      <button onClick={onBack} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors">
        <i className="fa-solid fa-arrow-left"></i> Back to Home
      </button>
      <div className="glass p-8 md:p-12 rounded-[2rem] border-white/5">
        <h1 className="text-4xl font-black text-white mb-8">Safety Guide</h1>
        <div className="space-y-12">
          <div className="flex gap-6">
            <div className="shrink-0 w-12 h-12 bg-red-500/20 text-red-400 flex items-center justify-center rounded-xl text-xl">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Avoid Direct Messages (DMs)</h3>
              <p className="text-gray-400">Staff will NEVER message you first. All transactions must occur within a ticket on the official Discord server.</p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="shrink-0 w-12 h-12 bg-blue-500/20 text-blue-400 flex items-center justify-center rounded-xl text-xl">
              <i className="fa-solid fa-id-card"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Verify Discord IDs</h3>
              <p className="text-gray-400">Cross-reference the moderator's ID with our official Moderator List. Scammers often use identical names and profile pictures.</p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="shrink-0 w-12 h-12 bg-green-500/20 text-green-400 flex items-center justify-center rounded-xl text-xl">
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Middleman Service</h3>
              <p className="text-gray-400">Always use a designated Middleman role holder. These accounts are aged, reputable, and have thousands of successful trades.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyGuide;
