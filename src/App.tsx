/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Users, 
  CreditCard, 
  Settings, 
  Plus, 
  Zap,
  Menu,
  Bell
} from 'lucide-react';
import { usePitchStore } from './store/usePitchStore';
import OrganizeMatch from './components/OrganizeMatch';
import TeamList from './components/TeamList';
import PaymentsView from './components/PaymentsView';
import Dashboard from './components/Dashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState<'partidos' | 'equipo' | 'pagos' | 'ajustes'>('partidos');
  const [showOrganize, setShowOrganize] = useState(false);
  const { 
    players, 
    loading, 
    financialSummary, 
    createMatch, 
    togglePayment,
    matches 
  } = usePitchStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'partidos':
        return <Dashboard setShowOrganize={setShowOrganize} matches={matches} />;
      case 'equipo':
        return <TeamList players={players} loading={loading} />;
      case 'pagos':
        return <PaymentsView summary={financialSummary} players={players} onToggle={togglePayment} />;
      case 'ajustes':
        return (
          <div className="flex flex-col items-center justify-center h-full opacity-50 px-8 text-center space-y-4">
            <Settings size={48} className="text-neon-text" />
            <h2 className="text-xl font-bold">AJUSTES</h2>
            <p className="text-sm">Configuración del perfil y notificaciones de Newls Soccer Play.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col max-w-lg mx-auto border-x border-white/5 relative overflow-hidden">
      {/* Top Bar */}
      <header className="p-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-neon-bg rounded-xl flex items-center justify-center neon-glow">
            <Trophy size={20} color="black" />
          </div>
          <h1 className="text-xl font-black tracking-tighter uppercase italic">
            NEWLS <span className="text-neon-text">SOCCER PLAY</span>
          </h1>
        </div>
        <div className="flex gap-3">
          <button className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
            <Bell size={20} className="text-white/60" />
          </button>
          <div className="w-10 h-10 rounded-full border border-neon-bg p-0.5">
            <img 
              src="https://images.unsplash.com/photo-1542156822-6924d1a71ace?q=80&w=200&h=200&auto=format&fit=crop" 
              alt="Profile" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow px-6 pb-32 overflow-y-auto custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Organize Modal */}
      <AnimatePresence>
        {showOrganize && (
          <OrganizeMatch 
            onClose={() => setShowOrganize(false)} 
            onCreate={createMatch}
          />
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      {activeTab === 'partidos' && (
        <button 
          onClick={() => setShowOrganize(true)}
          className="fixed bottom-28 right-[calc(50%-180px)] w-14 h-14 bg-neon-bg rounded-2xl flex items-center justify-center neon-glow text-black transition-transform active:scale-95 z-40"
        >
          <Plus size={32} strokeWidth={3} />
        </button>
      )}

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-black/80 backdrop-blur-xl border-t border-white/5 px-8 pt-4 pb-8 flex justify-between items-center z-50">
        <NavButton 
          active={activeTab === 'partidos'} 
          onClick={() => setActiveTab('partidos')}
          icon={<Zap size={24} />}
          label="Partidos"
        />
        <NavButton 
          active={activeTab === 'equipo'} 
          onClick={() => setActiveTab('equipo')}
          icon={<Users size={24} />}
          label="Equipo"
        />
        <NavButton 
          active={activeTab === 'pagos'} 
          onClick={() => setActiveTab('pagos')}
          icon={<CreditCard size={24} />}
          label="Pagos"
        />
        <NavButton 
          active={activeTab === 'ajustes'} 
          onClick={() => setActiveTab('ajustes')}
          icon={<Settings size={24} />}
          label="Ajustes"
        />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'text-neon-text' : 'text-white/40'}`}
    >
      <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'scale-100'}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-indicator"
          className="w-1.5 h-1.5 rounded-full bg-neon-bg mt-1"
        />
      )}
    </button>
  );
}
