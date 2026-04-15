import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { 
  Home, Map, Building, FileText, 
  History, DollarSign, PlusSquare, 
  CheckCircle, Globe, ShieldCheck, ArrowRight
} from 'lucide-react';

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const CONTRACT_ABI = [
  {"inputs":[{"internalType":"string","name":"_location","type":"string"},{"internalType":"uint256","name":"_area","type":"uint256"},{"internalType":"uint8","name":"_pType","type":"uint8"},{"internalType":"string","name":"_docHash","type":"string"}],"name":"registerProperty","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"_id","type":"uint256"},{"internalType":"uint256","name":"_price","type":"uint256"}],"name":"listForSale","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"_id","type":"uint256"}],"name":"buyProperty","outputs":[],"stateMutability":"payable","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"_id","type":"uint256"}],"name":"getProperty","outputs":[{"components":[{"internalType":"uint256","name":"id","type":"uint256"},{"internalType":"string","name":"location","type":"string"},{"internalType":"uint256","name":"area","type":"uint256"},{"internalType":"uint8","name":"pType","type":"uint8"},{"internalType":"string","name":"documentHash","type":"string"},{"internalType":"address payable","name":"currentOwner","type":"address"},{"internalType":"uint256","name":"price","type":"uint256"},{"internalType":"bool","name":"isForSale","type":"bool"},{"internalType":"bool","name":"exists","type":"bool"}],"internalType":"struct RealEstate.Property","name":"details","type":"tuple"},{"components":[{"internalType":"address","name":"from","type":"address"},{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"price","type":"uint256"},{"internalType":"uint256","name":"timestamp","type":"uint256"}],"internalType":"struct RealEstate.TransferHistory[]","name":"history","type":"tuple[]"}],"stateMutability":"view","type":"function"}
];

const PROPERTY_TYPES = ["Uy", "Yer", "Ofis"];

function App() {
  const { isConnected } = useAccount();
  const [tab, setTab] = useState('market'); // 'market', 'my', 'register'

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-green-600 p-2 rounded-xl shadow-lg shadow-green-100">
              <Home className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Real<span>Estate</span></h1>
          </div>
          
          <div className="flex items-center gap-6">
            <nav className="hidden lg:flex bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => setTab('market')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === 'market' ? 'bg-white shadow-sm text-green-600' : 'text-slate-500'}`}
              >
                <Globe size={16} /> Marketplace
              </button>
              <button 
                onClick={() => setTab('my')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === 'my' ? 'bg-white shadow-sm text-green-600' : 'text-slate-500'}`}
              >
                <Home size={16} /> Mening Mulklarim
              </button>
              <button 
                onClick={() => setTab('register')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === 'register' ? 'bg-white shadow-sm text-green-600' : 'text-slate-500'}`}
              >
                <PlusSquare size={16} /> Ro'yxatdan o'tkazish
              </button>
            </nav>
            <ConnectButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Kelajak ko'chmas mulk bozori
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl">
            Uylar va yerlarni blokcheyn orqali xavfsiz sotib oling. Barcha hujjatlar va egalik tarixi shaffof holda saqlanadi.
          </p>
        </section>

        {tab === 'market' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
            {/* Property Cards */}
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="h-56 bg-slate-200 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-green-600 shadow-sm">
                    Sotuvda
                  </div>
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                    <Building size={64} className="text-slate-300" />
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Zamonaviy Villa</h3>
                      <p className="text-sm text-slate-500 flex items-center gap-1"><Map size={14} /> Toshkent, Yunusobod</p>
                    </div>
                    <span className="text-lg font-black text-green-600">12.5 ETH</span>
                  </div>
                  <div className="flex gap-4 mb-6 border-y border-slate-50 py-4">
                    <div className="text-center flex-1">
                      <p className="text-[10px] uppercase font-bold text-slate-400">Maydoni</p>
                      <p className="font-bold text-sm">240 m²</p>
                    </div>
                    <div className="text-center flex-1 border-x border-slate-50">
                      <p className="text-[10px] uppercase font-bold text-slate-400">Turi</p>
                      <p className="font-bold text-sm">Uy</p>
                    </div>
                    <div className="text-center flex-1">
                      <p className="text-[10px] uppercase font-bold text-slate-400">ID</p>
                      <p className="font-bold text-sm">#00{i}</p>
                    </div>
                  </div>
                  <button className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-100 hover:bg-green-700 transition-all flex items-center justify-center gap-2">
                    <DollarSign size={18} /> Sotib olish
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'register' && (
          <div className="max-w-2xl mx-auto bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm animate-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold mb-2">Mulkni Ro'yxatdan O'tkazish</h2>
            <p className="text-slate-500 mb-8 font-medium">Blokcheyn tizimida mulk haqida ma'lumotlarni tasdiqlang.</p>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Joylashuvi (Manzil)</label>
                <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-green-500" placeholder="Masalan: Toshkent Sh. Mirobod Tumani 45-uy" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Maydoni (m²)</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" placeholder="Masalan: 120" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Mulk Turi</label>
                  <select className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none">
                    <option>Uy</option>
                    <option>Yer</option>
                    <option>Ofis</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Hujjat Hasini (IPFS)</label>
                <div className="relative">
                  <input className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl outline-none" placeholder="Qm..." />
                  <FileText className="absolute left-4 top-4 text-slate-400" />
                </div>
              </div>
              <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:opacity-90 transition-all">
                Ma'lumotlarni Tasdiqlash
              </button>
            </div>
          </div>
        )}

        {tab === 'my' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><History className="text-green-600" /> Tranzaksiyalar Tarixi</h3>
              <div className="space-y-4">
                {[1, 2].map(i => (
                  <div key={i} className="flex flex-col md:flex-row justify-between items-center p-6 bg-slate-50 rounded-2xl border border-slate-100 gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <ArrowRight className="text-green-500 rotate-[-45deg]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Mulk Sotib Olindi (#00{i})</p>
                        <p className="text-xs text-slate-400">2024-05-18 • Ethereuem Sepolia Network</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-green-600">12.5 ETH</p>
                      <p className="text-[10px] text-slate-400">Tx: 0x5a2...f3b</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Trust Badges */}
      <footer className="bg-white border-t border-slate-200 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-green-600" size={40} />
            <div>
              <h4 className="font-bold">Verified Documents</h4>
              <p className="text-xs text-slate-500">Hujjatlar blokcheynda himoyalangan.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <History className="text-green-600" size={40} />
            <div>
              <h4 className="font-bold">Full Audit Trail</h4>
              <p className="text-xs text-slate-500">Barcha egalik tarixi shaffof.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <CheckCircle className="text-green-600" size={40} />
            <div>
              <h4 className="font-bold">Instant Ownership</h4>
              <p className="text-xs text-slate-500">Savdo yakunlangan zahoti egalik o'tadi.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
