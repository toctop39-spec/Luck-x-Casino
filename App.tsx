import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  RefreshCw, Minus, Plus, Wallet, X, 
  MessageCircle, TrendingUp, Grid, Disc, Layers, Hash,
  Activity, Timer, User, Settings, Volume2, VolumeX,
  CreditCard, Bitcoin, ArrowRightLeft, CheckCircle2, Loader2, ArrowDownToLine, ArrowUpFromLine,
  Eye, EyeOff, Globe, Sparkles, Smile
} from 'lucide-react';

// --- ИКОНКИ ---
const Icons = {
  Crash: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>,
  Dice: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><circle cx="15.5" cy="15.5" r="1.5"></circle><circle cx="15.5" cy="8.5" r="1.5"></circle><circle cx="8.5" cy="15.5" r="1.5"></circle></svg>,
  Mines: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m12 8 4 4-4 4-4-4 4-4Z"></path></svg>,
  Coin: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>,
  Plinko: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="4" r="2"/><circle cx="8" cy="10" r="2"/><circle cx="16" cy="10" r="2"/><circle cx="4" cy="16" r="2"/><circle cx="12" cy="16" r="2"/><circle cx="20" cy="16" r="2"/></svg>,
  Stairs: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M3 21v-4h4v-4h4v-4h4v-4h4"/></svg>,
  Hilo: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8"/><path d="M8 12l4-4 4 4"/></svg>,
  Roulette: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="9"/><line x1="12" y1="15" x2="12" y2="22"/><line x1="2" y1="12" x2="9" y2="12"/><line x1="15" y1="12" x2="22" y2="12"/></svg>,
};

// --- КОНФИГУРАЦИЯ ВАЛЮТ И НАСТРОЕК ---
const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, decimals: 2 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, decimals: 2 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, decimals: 2 },
  RUB: { code: 'RUB', symbol: '₽', rate: 92.5, decimals: 2 },
  UAH: { code: 'UAH', symbol: '₴', rate: 39.5, decimals: 2 },
  KZT: { code: 'KZT', symbol: '₸', rate: 445.0, decimals: 2 },
  JPY: { code: 'JPY', symbol: '¥', rate: 151.5, decimals: 0 },
  BTC: { code: 'BTC', symbol: '₿', rate: 0.000015, decimals: 6 },
  ETH: { code: 'ETH', symbol: 'Ξ', rate: 0.0003, decimals: 4 },
  USDT: { code: 'USDT', symbol: '₮', rate: 1, decimals: 2 },
};

const AVATARS = ['🧑‍🚀', '🥷', '🦁', '👽', '🤖', '🦊', '🐼', '👻', '🤡', '🤑'];
const LANGUAGES = [
  { code: 'RU', name: 'Русский' },
  { code: 'EN', name: 'English' },
  { code: 'ES', name: 'Español' },
  { code: 'PT', name: 'Português' },
];

// --- КОНФИГУРАЦИЯ СЛОТОВ ---
const SYMBOLS = [
  { id: 'banana', label: '🍌', weight: 25, value: 0.02 },   
  { id: 'grape', label: '🍇', weight: 22, value: 0.04 },
  { id: 'watermelon', label: '🍉', weight: 18, value: 0.05 },
  { id: 'plum', label: '🫐', weight: 15, value: 0.08 },
  { id: 'apple', label: '🍎', weight: 12, value: 0.10 },
  { id: 'blue_candy', label: '💎', weight: 8, value: 0.25 },
  { id: 'green_candy', label: '💚', weight: 6, value: 0.50 },
  { id: 'purple_candy', label: '🔮', weight: 4, value: 1.00 },
  { id: 'heart_candy', label: '❤️', weight: 2, value: 2.50 },  
  { id: 'lollipop', label: '🍭', weight: 1, value: 5.00, isScatter: true }, 
];
const ROWS = 5; const COLS = 6; const BOMB_CHANCE = 0.01; 

// --- ГЛОБАЛЬНЫЕ КОМПОНЕНТЫ ---
const DemoToggle = ({ isDemo, setIsDemo }) => (
  <div className="flex items-center bg-[#0c0c10] p-1 rounded-xl border border-gray-800 shadow-inner">
    <button onClick={() => setIsDemo(true)} className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all duration-300 ${isDemo ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]' : 'text-gray-500 hover:text-gray-300'}`}>Demo</button>
    <button onClick={() => setIsDemo(false)} className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all duration-300 ${!isDemo ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'text-gray-500 hover:text-gray-300'}`}>Real</button>
  </div>
);

const WinLabel = ({ value, label, r, c, curr }) => (
  <div className="absolute z-40 pointer-events-none flex flex-col items-center justify-center translate-x-[-50%] translate-y-[-50%] animate-win-float" style={{ top: `${r * 20 + 10}%`, left: `${c * 16.66 + 8.33}%` }}>
    <div className="bg-white text-pink-600 px-3 py-1 rounded-full text-xs font-black uppercase shadow-[0_4px_15px_rgba(236,72,153,0.5)] border-2 border-pink-200">{label}</div>
    <div className="text-white font-black text-3xl md:text-4xl drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] mt-1 tracking-tighter">+{curr.symbol}{value.toFixed(curr.decimals)}</div>
  </div>
);

const CashoutEffect = ({ amount, curr, animationsEnabled = true }) => {
  if (!amount || !animationsEnabled) return null;
  return (
    <div className="absolute inset-0 z-[100] flex items-center justify-center pointer-events-none overflow-hidden rounded-3xl">
      <div className="absolute inset-0 bg-emerald-500/20 animate-flash-bg" />
      <div className="absolute w-[150%] h-[150%] bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(16,185,129,0.3)_350deg,transparent_360deg)] animate-[spin_3s_linear_infinite] opacity-50 mix-blend-screen" />
      <div className="relative flex items-center justify-center w-full h-full">
        <div className="text-yellow-400 font-black text-5xl md:text-7xl drop-shadow-[0_0_40px_rgba(234,179,8,0.8)] animate-cashout-text z-10 relative bg-black/60 px-10 py-6 rounded-[3rem] border-4 border-yellow-500/50 backdrop-blur-md flex items-center gap-4">
          <Sparkles className="animate-pulse w-10 h-10 md:w-16 md:h-16 text-yellow-400" />
          +{curr.symbol}{amount.toFixed(curr.decimals)}
        </div>
        {[...Array(25)].map((_, i) => (
          <div key={i} className="absolute text-5xl animate-fly-money z-0 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]" 
               style={{
                 left: '50%', top: '50%',
                 '--tx': `${(Math.random() - 0.5) * 800}px`, '--ty': `${-200 - Math.random() * 500}px`,
                 '--r': `${(Math.random() - 0.5) * 720}deg`, animationDelay: `${Math.random() * 0.15}s`
               }}>
            {['💵', '💰', '💎', '💸', '🪙'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- КОМПОНЕНТ: LIVE ЛЕНТА (ПРЯМОЙ ЭФИР) ---
const LiveFeed = ({ curr }) => {
  const [feedItems, setFeedItems] = useState([]);
  const NAMES = ['SlotGod', 'Crypto_99', 'NinjaX', 'LuckyWhale', 'Vovan', 'MaxBet', 'AlexReal', 'Winner2024', 'RichKid'];
  const GAMES = ['Crash', 'Slots', 'Plinko', 'Dice', 'Mines', 'Stairs', 'Coinflip', 'HiLo', 'Roulette'];

  useEffect(() => {
    const initialFeed = Array(6).fill(null).map((_, i) => ({
       id: `init-${i}`, user: NAMES[Math.floor(Math.random() * NAMES.length)], game: GAMES[Math.floor(Math.random() * GAMES.length)],
       bet: (Math.random() * 50 * curr.rate + (1 * curr.rate)).toFixed(curr.decimals), isWin: Math.random() > 0.4, mult: (Math.random() * 5 + 1).toFixed(2)
    }));
    setFeedItems(initialFeed);

    const interval = setInterval(() => {
      const isWin = Math.random() > 0.4;
      const bet = (Math.random() * 100 * curr.rate + (1 * curr.rate)).toFixed(curr.decimals);
      const newItem = {
        id: Date.now(), user: NAMES[Math.floor(Math.random() * NAMES.length)], game: GAMES[Math.floor(Math.random() * GAMES.length)],
        bet: bet, isWin: isWin, mult: isWin ? (Math.random() * 10 + 1.1).toFixed(2) : 0
      };
      setFeedItems(prev => [newItem, ...prev].slice(0, 10));
    }, 2000);
    return () => clearInterval(interval);
  }, [curr]);

  return (
    <div className="w-full max-w-7xl mx-auto bg-[#0c0c10] border border-gray-800/50 rounded-3xl p-6 shadow-2xl mt-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none"><Activity size={100} /></div>
      <h3 className="text-xl text-white font-black mb-6 flex items-center gap-3">
        <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
        Прямой эфир ставок
      </h3>
      <div className="flex flex-col gap-2 relative z-10">
         <div className="flex justify-between text-xs text-gray-500 font-bold uppercase tracking-widest px-6 pb-2 border-b border-gray-800/50">
            <span className="w-1/4">Игрок</span><span className="w-1/4">Игра</span><span className="w-1/4">Ставка</span><span className="w-1/4 text-right">Выигрыш</span>
         </div>
         <div className="space-y-2 mt-2">
           {feedItems.map((item) => (
             <div key={item.id} className="flex justify-between items-center bg-[#1a1a24] p-4 rounded-2xl animate-in slide-in-from-top-4 duration-300 border border-gray-800/30 hover:bg-gray-800/80 transition-colors">
               <span className="w-1/4 font-black text-gray-300 truncate">{item.user}</span>
               <span className="w-1/4 font-bold text-indigo-400">{item.game}</span>
               <span className="w-1/4 font-bold text-gray-400">{curr.symbol}{item.bet}</span>
               <span className={`w-1/4 text-right font-black ${item.isWin ? 'text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]' : 'text-gray-600'}`}>
                  {item.isWin ? `+${curr.symbol}${(item.bet * item.mult).toFixed(curr.decimals)}` : `-${curr.symbol}${item.bet}`}
               </span>
             </div>
           ))}
         </div>
      </div>
    </div>
  );
};


// --- 1. ИГРА: CRASH ---
const CrashGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode, animationsEnabled }) => {
  const [bet, setBet] = useState(10 * curr.rate);
  const [gameState, setGameState] = useState('waiting'); 
  const [timeLeft, setTimeLeft] = useState(5.0);
  const [multiplier, setMultiplier] = useState(1.00);
  const [crashPoint, setCrashPoint] = useState(0);
  const [playerState, setPlayerState] = useState('idle');
  const [cashoutMultiplier, setCashoutMultiplier] = useState(0); 
  const [history, setHistory] = useState([1.2, 3.4, 1.1, 12.5, 2.3]);
  const [winAmount, setWinAmount] = useState(null);

  useEffect(() => {
    let interval;
    if (gameState === 'waiting') {
      setMultiplier(1.0);
      let currentTimer = 5.0;
      interval = setInterval(() => {
        currentTimer -= 0.1;
        if (currentTimer <= 0) {
          clearInterval(interval);
          const point = Math.max(1.00, 0.99 / (1 - Math.random())); 
          setCrashPoint(Math.min(point, 50));
          setGameState('playing');
        } else {
          setTimeLeft(currentTimer);
        }
      }, 100);
    } else if (gameState === 'playing') {
      let currentMult = 1.00;
      interval = setInterval(() => {
        currentMult += 0.005 + (currentMult * 0.003); 
        if (currentMult >= crashPoint) {
          clearInterval(interval);
          setMultiplier(crashPoint);
          setGameState('crashed');
          setHistory(prev => [parseFloat(crashPoint.toFixed(2)), ...prev].slice(0, 5));
        } else {
          setMultiplier(currentMult);
        }
      }, 30); 
    } else if (gameState === 'crashed') {
      interval = setTimeout(() => {
        setPlayerState('idle'); setGameState('waiting');
      }, 3000);
    }
    return () => { if (interval) clearInterval(interval); if (interval) clearTimeout(interval); };
  }, [gameState, crashPoint]);

  const handleBetClick = () => {
    if (gameState === 'waiting' && playerState === 'idle' && balance >= bet && bet > 0) {
      setBalance(prev => prev - bet);
      setPlayerState('bet_placed');
    }
  };

  const handleCashOut = () => {
    if (gameState === 'playing' && playerState === 'bet_placed') {
      const win = bet * multiplier;
      setBalance(prev => prev + win); 
      setCashoutMultiplier(multiplier);
      setPlayerState('cashed_out');
      setWinAmount(win);
      setTimeout(() => setWinAmount(null), 2500);
    }
  };

  const visualMult = Math.min(multiplier, 15);
  const progress = Math.max(0, Math.min((visualMult - 1) / 14, 1)); 
  const rocketX = progress * 85; 
  const rocketY = Math.pow(progress, 2) * 85; 
  const angleRad = Math.atan(2 * progress);
  const angleDeg = angleRad * (180 / Math.PI);
  const cssAngle = 45 - angleDeg; 

  let btnText = "ОЖИДАНИЕ..."; let btnClass = "bg-gray-700 text-gray-400"; let onBtnClick = () => {}; let disabled = true;

  if (gameState === 'waiting') {
    if (playerState === 'idle') {
      btnText = "СДЕЛАТЬ СТАВКУ"; btnClass = "bg-emerald-500 hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.4)]";
      onBtnClick = handleBetClick; disabled = bet > balance || bet <= 0;
    } else if (playerState === 'bet_placed') {
      btnText = "СТАВКА ПРИНЯТА"; btnClass = "bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] cursor-default";
    }
  } else if (gameState === 'playing') {
    if (playerState === 'bet_placed') {
      btnText = `ЗАБРАТЬ ${curr.symbol}${(bet * multiplier).toFixed(curr.decimals)}`;
      btnClass = "bg-orange-500 hover:bg-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.4)]";
      onBtnClick = handleCashOut; disabled = false;
    } else if (playerState === 'cashed_out') {
      btnText = `ВЫШЕЛ НА ${cashoutMultiplier.toFixed(2)}x`; btnClass = "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default";
    } else {
      btnText = "ПОЛЕТ..."; btnClass = "bg-gray-800 text-gray-500 cursor-default";
    }
  } else if (gameState === 'crashed') {
    btnText = playerState === 'bet_placed' ? "ВЫ ПРОИГРАЛИ" : (playerState === 'cashed_out' ? "ПОБЕДА!" : "РАУНД ЗАВЕРШЕН");
    btnClass = playerState === 'bet_placed' ? "bg-rose-600/50 text-rose-300" : (playerState === 'cashed_out' ? "bg-emerald-600/50 text-emerald-300" : "bg-gray-800 text-gray-500");
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full items-center">
      <div className="w-full lg:w-1/3 bg-gray-900/60 p-6 rounded-3xl border border-gray-800 flex flex-col min-h-[350px]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-black text-white flex items-center gap-2">
            <Icons.Crash/> Crash {gameState === 'playing' && <span className="hidden sm:flex items-center gap-2 text-sm text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>LIVE</span>}
          </h2>
          <DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} />
        </div>

        <div className="mb-4">
          <label className="block text-gray-400 text-sm mb-2 font-medium">Сумма ставки</label>
          <div className="flex bg-[#1a1a24] rounded-2xl border border-gray-700/50 focus-within:border-emerald-500/50 transition-colors">
            <span className="pl-4 flex items-center text-emerald-500 font-bold">{curr.symbol}</span>
            <input type="number" value={bet} onChange={(e) => setBet(Number(e.target.value))} disabled={gameState !== 'waiting' || playerState !== 'idle'} className="w-full bg-transparent text-white p-4 outline-none font-bold text-xl disabled:opacity-50" />
          </div>
        </div>
        <button onClick={onBtnClick} disabled={disabled} className={`mt-auto py-5 rounded-2xl font-black text-xl transition-all active:scale-95 ${btnClass}`}>{btnText}</button>
      </div>

      <div className="flex-1 w-full bg-gradient-to-tr from-[#0b0f19] to-[#1a1b3a] rounded-3xl h-[400px] relative flex flex-col items-center justify-center border border-gray-800 shadow-2xl overflow-hidden">
        <CashoutEffect amount={winAmount} curr={curr} animationsEnabled={animationsEnabled} />
        <div className={`absolute inset-0 opacity-50 ${gameState === 'playing' && animationsEnabled ? 'animate-stars' : ''}`} style={{backgroundImage: 'radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)), radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)), radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0,0,0,0)), radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0))', backgroundRepeat: 'repeat', backgroundSize: '200px 200px'}} />

        {gameState === 'waiting' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
             <Timer size={48} className="text-emerald-400 mb-4 animate-pulse" />
             <div className="text-2xl font-black text-white mb-2 tracking-widest">ПОДГОТОВКА</div>
             <div className="w-64 h-3 bg-gray-800 rounded-full overflow-hidden mb-4">
                <div className="h-full bg-emerald-500 transition-all duration-100 ease-linear" style={{ width: `${(timeLeft / 5) * 100}%` }}></div>
             </div>
             <div className="text-emerald-400 font-bold">{timeLeft.toFixed(1)}s</div>
          </div>
        )}

        {(gameState === 'playing' || gameState === 'crashed') && (
          <div className={`text-7xl font-black z-20 transition-all duration-300 ${gameState === 'crashed' ? 'text-rose-500 scale-110 drop-shadow-[0_0_30px_rgba(244,63,94,0.6)]' : 'text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]'}`}>
            {multiplier.toFixed(2)}x
          </div>
        )}
        {gameState === 'crashed' && <div className="z-20 text-rose-500 font-bold uppercase mt-2 animate-bounce">Crashed</div>}

        {(gameState === 'playing' || gameState === 'crashed') && (
          <div className="absolute bottom-6 left-6 w-full h-full pointer-events-none z-10">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-60 overflow-visible" preserveAspectRatio="none">
              <path d="M 0,100 Q 42.5,100 85,15" fill="none" stroke="#f97316" strokeWidth="0.5" strokeLinecap="round" strokeDasharray="2 2" />
              <path d={`M 0,100 Q ${rocketX/2},100 ${rocketX},${100 - rocketY}`} fill="none" stroke={gameState === 'crashed' ? '#f43f5e' : '#10b981'} strokeWidth="1.5" strokeLinecap="round" className={gameState === 'crashed' ? "drop-shadow-[0_0_8px_#f43f5e]" : "drop-shadow-[0_0_8px_#10b981]"} />
            </svg>
            {gameState === 'crashed' ? (
              <div className={`absolute text-7xl ${animationsEnabled ? 'animate-explode' : ''} drop-shadow-[0_0_20px_rgba(239,68,68,1)] z-30`} style={{ bottom: `${rocketY}%`, left: `${rocketX}%`, transform: 'translate(-50%, 50%)' }}>💥</div>
            ) : (
              <div className="absolute z-30 opacity-100" style={{ bottom: `${rocketY}%`, left: `${rocketX}%`, transform: `translate(-50%, 50%) rotate(${cssAngle}deg)`, transition: 'bottom 30ms linear, left 30ms linear, transform 30ms linear' }}>
                  <div className={`text-5xl drop-shadow-[0_0_20px_rgba(249,115,22,0.8)] ${animationsEnabled ? 'animate-rocket-shake' : ''}`}>🚀</div>
              </div>
            )}
          </div>
        )}

        <div className="absolute top-4 right-4 flex gap-2 z-20">
          {history.map((h, i) => <span key={i} className={`px-3 py-1 rounded-full text-xs font-bold border ${h >= 2 ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border-rose-500/30'}`}>{h.toFixed(2)}x</span>)}
        </div>
      </div>
    </div>
  );
};


// --- СЛОТЫ ---
const SlotsGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode, animationsEnabled }) => {
  const [items, setItems] = useState([]);
  const [bet, setBet] = useState(1.00 * curr.rate);
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentWin, setCurrentWin] = useState(0);
  const [totalMultiplier, setTotalMultiplier] = useState(0);
  const [winLabels, setWinLabels] = useState([]);
  const [showMultipliers, setShowMultipliers] = useState(false);

  const generateSymbol = useCallback((r, c, yOffset = 0) => {
    let symData;
    if (Math.random() < BOMB_CHANCE) {
      const mults = [2, 3, 5, 10, 25, 50, 100];
      symData = { id: 'bomb', label: '💣', multiplier: mults[Math.floor(Math.random() * mults.length)] };
    } else {
      const totalWeight = SYMBOLS.reduce((acc, s) => acc + s.weight, 0);
      let random = Math.random() * totalWeight;
      for (const s of SYMBOLS) {
        if (random < s.weight) { symData = s; break; }
        random -= s.weight;
      }
    }
    return { ...symData, r, c, instanceId: Math.random(), isWinning: false, yOffset };
  }, []);

  useEffect(() => {
    const initial = [];
    for (let r = 0; r < ROWS; r++) { for (let c = 0; c < COLS; c++) { initial.push({ ...generateSymbol(r, c), yOffset: 0 }); } }
    setItems(initial);
  }, [generateSymbol]);

  const findWins = useCallback((currentItems) => {
    const counts = {};
    currentItems.forEach(item => { if (item.id !== 'bomb' && !item.isWinning) { counts[item.id] = (counts[item.id] || 0) + 1; } });
    const winningIds = Object.keys(counts).filter(id => { const s = SYMBOLS.find(x => x.id === id); return s?.isScatter ? counts[id] >= 4 : counts[id] >= 8; });
    if (winningIds.length === 0) {
      const bombs = currentItems.filter(i => i.id === 'bomb'); return { hasWins: false, multiplier: bombs.reduce((acc, b) => acc + b.multiplier, 0) };
    }
    let stepWin = 0; const labels = []; const winIdsSet = new Set(winningIds);
    winningIds.forEach(id => {
      const s = SYMBOLS.find(x => x.id === id);
      let multiplierForCount = 1;
      if (!s.isScatter) { if (counts[id] >= 12) multiplierForCount = 2.5; else if (counts[id] >= 10) multiplierForCount = 1.5; } 
      else { if (counts[id] >= 6) multiplierForCount = 20; else if (counts[id] >= 5) multiplierForCount = 5; }
      const val = s.value * bet * multiplierForCount; stepWin += val;
      const first = currentItems.find(i => i.id === id); labels.push({ value: val, label: s.label, r: first.r, c: first.c });
    });
    return { hasWins: true, winIdsSet, stepWin, labels };
  }, [bet]);

  const runGameCycle = useCallback(async (currentItems, accumulatedWin) => {
    const winData = findWins(currentItems);
    if (winData.hasWins) {
      setWinLabels(winData.labels);
      const markedItems = currentItems.map(item => winData.winIdsSet.has(item.id) ? { ...item, isWinning: true } : item);
      setItems(markedItems);
      await new Promise(r => setTimeout(r, 800));
      setWinLabels([]);
      const nextItems = []; const newWinTotal = accumulatedWin + winData.stepWin; setCurrentWin(newWinTotal);
      for (let c = 0; c < COLS; c++) {
        const survivors = markedItems.filter(i => i.c === c && !i.isWinning).sort((a, b) => b.r - a.r);
        survivors.forEach((s, idx) => nextItems.push({ ...s, r: ROWS - 1 - idx, yOffset: 0 }));
        const needed = ROWS - survivors.length;
        for (let i = 0; i < needed; i++) { nextItems.push(generateSymbol(needed - 1 - i, c, -needed)); }
      }
      setItems(nextItems);
      setTimeout(() => { setItems(prev => prev.map(i => ({ ...i, yOffset: 0 }))); }, 50);
      await new Promise(r => setTimeout(r, 600));
      runGameCycle(nextItems.map(i => ({...i, yOffset: 0})), newWinTotal);
    } else {
      if (accumulatedWin > 0) {
        if (winData.multiplier > 0) {
          setTotalMultiplier(winData.multiplier); setShowMultipliers(true);
          await new Promise(r => setTimeout(r, 1500));
          const final = accumulatedWin * winData.multiplier; setCurrentWin(final); setBalance(prev => prev + final); setShowMultipliers(false);
        } else { setBalance(prev => prev + accumulatedWin); }
      }
      setIsSpinning(false);
    }
  }, [findWins, generateSymbol, setBalance]);

  const startSpin = async () => {
    if (isSpinning || balance < bet || bet <= 0) return;
    setBalance(prev => prev - bet); setCurrentWin(0); setTotalMultiplier(0); setWinLabels([]); setIsSpinning(true);
    setItems(prev => prev.map(item => ({ ...item, yOffset: ROWS + 2 })));
    await new Promise(r => setTimeout(r, 400));
    const newItems = [];
    for (let r = 0; r < ROWS; r++) { for (let c = 0; c < COLS; c++) { newItems.push(generateSymbol(r, c, -ROWS - 2)); } }
    setItems(newItems);
    setTimeout(() => { setItems(prev => prev.map(item => ({ ...item, yOffset: 0 }))); }, 50);
    await new Promise(r => setTimeout(r, 800));
    runGameCycle(newItems.map(i => ({...i, yOffset: 0})), 0);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full relative font-sans">
      {showMultipliers && (
        <div className={`absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-[40px] ${animationsEnabled ? 'animate-in fade-in duration-300' : ''}`}>
           <div className={`bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 p-10 rounded-full border-[12px] border-white/20 shadow-[0_0_100px_rgba(239,68,68,0.8)] scale-125 ${animationsEnabled ? 'animate-bounce-in' : ''} flex flex-col items-center`}>
              <span className="text-white font-black text-sm uppercase tracking-widest drop-shadow-md">Tumble Multiplier</span>
              <h3 className="text-white text-8xl font-black italic drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] leading-none">x{totalMultiplier}</h3>
           </div>
        </div>
      )}
      
      <div className="w-full max-w-5xl flex justify-end mb-4">
         <DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} />
      </div>

      <div className="relative p-3 md:p-5 rounded-[40px] border-[8px] md:border-[12px] border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] w-full max-w-5xl aspect-[5/4] md:aspect-[16/10]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-500/10 via-transparent to-transparent animate-[spin_60s_linear_infinite] pointer-events-none"></div>
        <div className="relative w-full h-full rounded-2xl bg-black/40 backdrop-blur-sm overflow-hidden border border-white/10 shadow-inner">
          {winLabels.map((l, idx) => <WinLabel key={idx} {...l} curr={curr} />)}
          {items.map((item) => (
            <div key={item.instanceId} className={`absolute flex items-center justify-center transition-all duration-[600ms] ${item.isWinning ? 'scale-0 opacity-0 rotate-180' : 'scale-100 rotate-0'}`} style={{ width: `${100 / COLS}%`, height: `${100 / ROWS}%`, left: `${item.c * (100 / COLS)}%`, top: `${(item.r + item.yOffset) * (100 / ROWS)}%`, transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
              <div className={`relative w-[85%] h-[85%] flex items-center justify-center rounded-2xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl select-none transition-transform hover:scale-110 ${item.id === 'bomb' ? `bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-yellow-300 via-red-500 to-purple-600 border-4 border-white/80 shadow-[0_0_20px_rgba(239,68,68,0.8)] ${animationsEnabled ? 'animate-[pulse_1s_ease-in-out_infinite]' : ''}` : 'drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]'}`}>
                {item.id === 'bomb' ? (
                  <div className="flex flex-col items-center justify-center w-full h-full relative">
                    <span className="text-3xl md:text-5xl drop-shadow-md">💣</span>
                    <span className="absolute bottom-1 right-1 bg-white text-red-600 font-black text-[10px] md:text-sm px-1.5 py-0.5 rounded-md shadow-md border border-red-200">x{item.multiplier}</span>
                  </div>
                ) : ( item.label )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full max-w-4xl mt-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-[30px] p-4 flex items-center justify-between border-4 border-gray-700/50 shadow-2xl relative z-10 overflow-hidden">
        <div className="flex flex-col items-center md:items-start min-w-[120px] z-10">
          <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Balance</span>
          <span className="text-white font-black text-xl md:text-2xl">{curr.symbol}{balance.toFixed(curr.decimals)}</span>
        </div>
        <div className="flex items-center gap-4 z-10">
          <div className="hidden md:flex items-center bg-black/50 rounded-2xl p-1 border border-gray-700">
            <button onClick={() => setBet(b => Math.max(0.10 * curr.rate, b - (1 * curr.rate)))} disabled={isSpinning} className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl transition disabled:opacity-50"><Minus size={20}/></button>
            <div className="flex flex-col items-center px-4 min-w-[100px]"><span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Total Bet</span><span className="text-white font-black text-xl">{curr.symbol}{bet.toFixed(curr.decimals)}</span></div>
            <button onClick={() => setBet(b => b + (1 * curr.rate))} disabled={isSpinning} className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl transition disabled:opacity-50"><Plus size={20}/></button>
          </div>
          <button onClick={startSpin} disabled={isSpinning || balance < bet} className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center transition-all duration-200 border-[6px] border-gray-900 ${isSpinning || balance < bet ? 'bg-gray-700 opacity-50' : 'bg-gradient-to-b from-green-400 to-emerald-600 hover:brightness-110 shadow-lg active:scale-90'}`}>
            <RefreshCw size={32} md={40} className={`text-white ${isSpinning ? 'animate-spin' : ''}`} />
          </button>
        </div>
        <div className="flex flex-col items-center md:items-end min-w-[120px] z-10">
          <span className="text-[10px] text-pink-400 font-black uppercase tracking-widest">Last Win</span>
          <span className="text-yellow-400 font-black text-xl md:text-2xl">{curr.symbol}{currentWin.toFixed(curr.decimals)}</span>
        </div>
      </div>
    </div>
  );
};


// --- ПЛИНКО ---
const PlinkoGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode }) => {
  const [bet, setBet] = useState(10 * curr.rate); const canvasRef = useRef(null); const ballsRef = useRef([]); const rows = 8; const multipliers = [29, 4, 1.5, 0.3, 0.2, 0.3, 1.5, 4, 29];
  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d'); const width = 600, height = 480, startY = 60, rowHeight = 35, colWidth = 40, startX = width / 2;
    const render = () => {
      ctx.clearRect(0, 0, width, height); ctx.fillStyle = '#4b5563'; 
      for(let r = 0; r <= rows; r++) for(let c = 0; c <= r; c++) { ctx.beginPath(); ctx.arc(startX + (c - r/2) * colWidth, startY + r * rowHeight, 4, 0, Math.PI * 2); ctx.fill(); }
      const boxY = startY + (rows + 1) * rowHeight - 10;
      multipliers.forEach((m, i) => {
         const x = startX + (i - rows/2) * colWidth; ctx.fillStyle = m >= 2 ? '#10b981' : '#374151';
         ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x-18, boxY, 36, 28, 6) : ctx.fillRect(x-18, boxY, 36, 28); ctx.fill();
         ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(m + 'x', x, boxY + 18);
      });
      const newBalls = [];
      ballsRef.current.forEach(ball => {
         ball.progress += 0.08;
         if (ball.progress >= 1) {
            ball.step++; ball.progress = 0;
            if (ball.step > rows) { setBalance(prev => prev + (ball.bet * multipliers[ball.path.reduce((a, b) => a + b, 0) + rows/2])); return; }
         }
         newBalls.push(ball);
         let x = startX + ball.path.slice(0, Math.min(ball.step, rows)).reduce((a, b) => a + b, 0) * colWidth; let y = startY + ball.step * rowHeight;
         if (ball.step < rows) { x += ((startX + (ball.path.slice(0, Math.min(ball.step, rows)).reduce((a, b) => a + b, 0) + ball.path[ball.step]) * colWidth) - x) * ball.progress; y += rowHeight * ball.progress; y -= Math.sin(ball.progress * Math.PI) * 15; } else { y += (boxY + 14 - y) * ball.progress; }
         ctx.fillStyle = '#ec4899'; ctx.shadowColor = '#f472b6'; ctx.shadowBlur = 15; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
      });
      ballsRef.current = newBalls; requestAnimationFrame(render);
    };
    const animId = requestAnimationFrame(render); return () => cancelAnimationFrame(animId);
  }, [setBalance]);
  const dropBall = (count = 1) => { if (bet * count > balance || bet <= 0) return; setBalance(prev => prev - (bet * count)); for (let i = 0; i < count; i++) setTimeout(() => ballsRef.current.push({ id: Math.random(), path: Array.from({length: rows}, () => Math.random() > 0.5 ? 0.5 : -0.5), step: 0, progress: 0, bet }), i * 150); };
  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full items-center justify-center min-h-[500px]">
        <div className="w-full lg:w-1/3 bg-gray-900/60 p-6 rounded-3xl border border-gray-800 flex flex-col min-h-[350px] shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">Plinko</h2>
            <DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} />
          </div>
          <div className="mb-4"><label className="block text-gray-400 text-sm mb-2">Ставка</label><div className="flex bg-[#1a1a24] rounded-2xl overflow-hidden border border-gray-700/50 focus-within:border-pink-500/50"><span className="pl-4 flex items-center text-pink-500 font-bold">{curr.symbol}</span><input type="number" value={bet} onChange={(e) => setBet(Number(e.target.value))} className="w-full bg-transparent text-white p-4 outline-none font-bold text-xl" /></div></div>
          <div className="mt-auto space-y-3"><button onClick={() => dropBall(1)} disabled={bet > balance} className="w-full py-4 rounded-xl font-black text-white bg-pink-600 hover:bg-pink-500 transition shadow-lg active:scale-95">1 ШАРИК</button><button onClick={() => dropBall(10)} disabled={bet * 10 > balance} className="w-full py-3 rounded-xl font-bold text-pink-300 border border-pink-500/30 hover:bg-pink-500/10 transition active:scale-95">10 ШАРИКОВ</button></div>
        </div>
        <div className="bg-[#0f0f13] rounded-[2rem] border border-gray-800 p-2 shadow-2xl"><canvas ref={canvasRef} width={600} height={480} className="w-full max-w-[550px] h-auto"></canvas></div>
    </div>
  );
};

const DiceGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode, animationsEnabled }) => {
  const [bet, setBet] = useState(10 * curr.rate); const [chance, setChance] = useState(50); const [result, setResult] = useState(null); const [isWin, setIsWin] = useState(null); const [isRolling, setIsRolling] = useState(false); const [winAmount, setWinAmount] = useState(null);
  const roll = () => {
    if (balance < bet || isRolling) return; setBalance(prev => prev - bet); setIsRolling(true); setResult(null); setIsWin(null);
    let ticks = 0; const finalResult = (Math.random() * 100).toFixed(2); const win = parseFloat(finalResult) < chance;
    const interval = setInterval(() => {
       setResult((Math.random() * 100).toFixed(2)); ticks++;
       if(ticks > 15) { clearInterval(interval); setResult(finalResult); setIsWin(win); setIsRolling(false); if (win) { const won = bet * (99 / chance); setBalance(prev => prev + won); setWinAmount(won); setTimeout(() => setWinAmount(null), 2500); } }
    }, 40);
  };
  return (
    <div className="max-w-3xl mx-auto bg-gray-900/60 p-10 rounded-[2.5rem] border border-gray-800 shadow-2xl relative overflow-hidden">
      <div className="absolute top-6 right-6 z-20"><DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} /></div>
      <CashoutEffect amount={winAmount} curr={curr} animationsEnabled={animationsEnabled} />
      <div className="bg-[#0c0c10] rounded-3xl h-56 flex flex-col items-center justify-center mb-10 border border-gray-800 relative shadow-inner overflow-hidden mt-8">
        {isRolling && <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500/50 shadow-[0_0_20px_#6366f1] animate-[scan_0.5s_linear_infinite]" />}
        <span className={`text-8xl font-black transition-all ${isRolling ? 'text-gray-500 blur-[1px]' : isWin ? 'text-emerald-400 drop-shadow-[0_0_30px_rgba(16,185,129,0.5)] scale-110' : result ? 'text-rose-500' : 'text-gray-700'}`}>{result || '00.00'}</span>
        <div className="absolute top-4 bg-gray-800/80 px-4 py-1 rounded-full text-xs font-bold text-gray-400">ЦЕЛЬ: МЕНЬШЕ <span className="text-white">{chance.toFixed(2)}</span></div>
      </div>
      <input type="range" min="1" max="95" value={chance} onChange={e => setChance(Number(e.target.value))} disabled={isRolling} className="w-full h-4 bg-gray-800 rounded-full mb-10 appearance-none cursor-pointer accent-indigo-500 shadow-inner" />
      <div className="flex gap-4 items-end">
        <div className="flex-1"><label className="text-gray-400 text-xs mb-2 block font-bold uppercase tracking-wider">Ставка ({curr.symbol})</label><input type="number" value={bet} onChange={e => setBet(Number(e.target.value))} disabled={isRolling} className="w-full bg-[#1a1a24] p-4 rounded-2xl border border-gray-800 text-white font-bold text-xl outline-none focus:border-indigo-500 transition-colors" /></div>
        <button onClick={roll} disabled={isRolling || balance < bet} className="flex-1 py-4 bg-indigo-600 rounded-2xl font-black text-white text-xl hover:bg-indigo-500 active:scale-95 transition disabled:opacity-50 disabled:active:scale-100 shadow-[0_0_20px_rgba(79,70,229,0.4)]">{isRolling ? '...' : `БРОСОК (x${(99/chance).toFixed(2)})`}</button>
      </div>
    </div>
  );
};

const MinesGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode, animationsEnabled }) => {
  const [bet, setBet] = useState(10 * curr.rate);
  const [mines, setMines] = useState(3);
  const [grid, setGrid] = useState(Array(25).fill({ revealed: false, isMine: false }));
  const [gameState, setGameState] = useState('idle');
  const [revealed, setRevealed] = useState(0);
  const [winAmount, setWinAmount] = useState(null);
  const trackRef = useRef(null);

  const getMultiplier = (rev) => {
    if (rev === 0) return 1.0;
    let mult = 1;
    let safe = 25 - mines;
    for (let i = 0; i < rev; i++) mult *= (25 - i) / (safe - i);
    return mult * 0.99;
  };

  const start = () => {
    if (balance < bet) return;
    setBalance(prev => prev - bet);
    setGameState('playing');
    setRevealed(0);
    let newGrid = Array(25).fill(null).map(() => ({ revealed: false, isMine: false }));
    let count = 0;
    while(count < mines) {
      let idx = Math.floor(Math.random() * 25);
      if(!newGrid[idx].isMine) { newGrid[idx].isMine = true; count++; }
    }
    setGrid(newGrid);
  };

  const reveal = (i) => {
    if (gameState !== 'playing' || grid[i].revealed) return;
    let newGrid = [...grid];
    newGrid[i].revealed = true;
    if (newGrid[i].isMine) {
      setGameState('lost');
      newGrid.forEach((cell, index) => {
        if (cell.isMine && !cell.revealed) {
          setTimeout(() => setGrid(g => { const ng = [...g]; ng[index] = {...ng[index], revealed: true}; return ng; }), index * 40);
        }
      });
      setGrid(newGrid);
    } else {
      setRevealed(prev => prev + 1);
      setGrid(newGrid);
    }
  };

  const cashout = () => {
    if (revealed === 0) return;
    const win = bet * getMultiplier(revealed);
    setBalance(prev => prev + win);
    setGameState('idle');
    setWinAmount(win);
    setTimeout(() => setWinAmount(null), 2500);
  };

  useEffect(() => {
    if (trackRef.current) {
       const activeEl = trackRef.current.querySelector('.active-step');
       if (activeEl) {
         activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
       }
    }
  }, [revealed, gameState]);

  const safeCellsCount = 25 - mines;
  const multipliersList = Array.from({ length: safeCellsCount }, (_, i) => getMultiplier(i + 1));
  const currentMult = getMultiplier(revealed);

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-stretch justify-center min-h-[500px]">
      <div className="w-full lg:w-1/3 bg-gray-900/60 p-6 rounded-3xl border border-gray-800 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-black flex items-center gap-2"><Icons.Mines/> Mines</h2>
          <DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} />
        </div>
        
        <div className="flex bg-[#1a1a24] rounded-2xl mb-4 border border-gray-700/50 focus-within:border-emerald-500 overflow-hidden">
          <span className="pl-4 flex items-center font-bold text-gray-500">{curr.symbol}</span>
          <input type="number" value={bet} onChange={e => setBet(Number(e.target.value))} disabled={gameState==='playing'} className="bg-transparent w-full text-white p-4 outline-none font-bold text-xl" />
        </div>
        
        <select value={mines} onChange={e => setMines(Number(e.target.value))} disabled={gameState==='playing'} className="bg-[#1a1a24] text-white p-4 rounded-2xl mb-6 border border-gray-700/50 outline-none font-bold focus:border-emerald-500 transition-colors cursor-pointer">
          {[1,3,5,10,15,20].map(m => <option key={m} value={m}>{m} Мин</option>)}
        </select>
        
        {gameState === 'playing' ? ( 
          <button onClick={cashout} disabled={revealed===0} className="mt-auto py-5 bg-orange-500 hover:bg-orange-400 rounded-2xl font-black text-white text-lg shadow-[0_0_20px_rgba(249,115,22,0.4)] transition active:scale-95 disabled:opacity-50 disabled:shadow-none flex flex-col items-center justify-center leading-none gap-1">
            <span>ЗАБРАТЬ {curr.symbol}{(bet * currentMult).toFixed(curr.decimals)}</span>
          </button> 
        ) : ( 
          <button onClick={start} disabled={balance < bet} className="mt-auto py-5 bg-emerald-600 hover:bg-emerald-500 rounded-2xl font-black text-white text-xl shadow-[0_0_20px_rgba(16,185,129,0.4)] transition active:scale-95 disabled:opacity-50">
            ИГРАТЬ
          </button> 
        )}
      </div>

      <div className="w-full lg:w-2/3 flex flex-col bg-[#0f0f13] rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden">
        <CashoutEffect amount={winAmount} curr={curr} animationsEnabled={animationsEnabled} />
        
        <div className="flex-1 flex items-center justify-center p-6 w-full">
          <div className="relative grid grid-cols-5 gap-2 sm:gap-3 perspective-1000">
            {grid.map((c, i) => ( 
              <div key={i} onClick={() => reveal(i)} className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 cursor-pointer group z-20"> 
                <div className={`relative w-full h-full preserve-3d transition-transform duration-500`} style={{ transform: c.revealed ? 'rotateY(180deg)' : 'rotateY(0deg)' }}> 
                  <div className="absolute inset-0 bg-gray-800 rounded-xl border-b-4 border-gray-900 group-hover:bg-gray-700 group-hover:-translate-y-1 transition-all backface-hidden shadow-md"></div> 
                  <div className={`absolute inset-0 rounded-xl flex items-center justify-center text-2xl sm:text-3xl backface-hidden rotate-y-180 shadow-inner ${c.isMine ? 'bg-rose-500/20 border-2 border-rose-500' : 'bg-emerald-500/20 border-2 border-emerald-500'}`}> 
                    {c.isMine ? <span className={animationsEnabled ? "animate-explode" : ""}>💣</span> : <span className={`${animationsEnabled ? 'animate-bounce-in' : ''} drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]`}>💎</span>} 
                  </div> 
                </div> 
              </div> 
            ))}
          </div>
        </div>

        <div className="w-full bg-[#111116] border-t border-gray-800/80 p-4 shrink-0">
           <div className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-widest mb-3 pl-2 flex justify-between items-center">
             <span>Все множители (x)</span>
             {gameState === 'playing' && revealed < safeCellsCount && (
                <span className="text-emerald-400">Следующий: x{getMultiplier(revealed + 1).toFixed(2)}</span>
             )}
           </div>
           <div ref={trackRef} className="flex gap-2 overflow-x-auto custom-scrollbar pb-2 px-2 scroll-smooth">
             {multipliersList.map((m, idx) => {
                const step = idx + 1;
                const isCurrent = revealed === step;
                const isPassed = revealed > step;
                const isNext = revealed + 1 === step;

                let bgClass = "bg-[#1a1a24] text-gray-500 border-gray-800";
                if (isCurrent) bgClass = "active-step bg-emerald-500 text-white border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)] transform scale-110";
                else if (isPassed) bgClass = "bg-emerald-500/20 text-emerald-500 border-emerald-500/30";
                else if (isNext && gameState === 'playing') bgClass = "active-step bg-[#1a1a24] text-gray-300 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.1)]";

                return (
                  <div key={idx} className={`shrink-0 flex flex-col items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl border-2 transition-all duration-300 ${bgClass}`}>
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider mb-0.5 opacity-80">{step} 💎</span>
                    <span className="font-black text-xs sm:text-sm">x{m.toFixed(2)}</span>
                  </div>
                );
             })}
           </div>
        </div>
      </div>
    </div>
  );
};

const CoinflipGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode, animationsEnabled }) => {
  const [bet, setBet] = useState(10 * curr.rate); const [flipping, setFlipping] = useState(false); const [side, setSide] = useState('heads'); const [rotation, setRotation] = useState(0); const [winAmount, setWinAmount] = useState(null);
  const play = () => { if (balance < bet || flipping) return; setBalance(b => b - bet); setFlipping(true); const win = Math.random() > 0.5; const landedSide = win ? side : (side === 'heads' ? 'tails' : 'heads'); const extra = landedSide === 'tails' ? 180 : 0; const newRotation = rotation + 1800 + extra - (rotation % 360); setRotation(newRotation); setTimeout(() => { setFlipping(false); if (win) { const won = bet * 1.95; setBalance(b => b + won); setWinAmount(won); setTimeout(() => setWinAmount(null), 2500); } }, 1500); };
  return (
    <div className="max-w-md mx-auto text-center bg-gray-900/60 p-10 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden">
      <div className="absolute top-6 right-6 z-20"><DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} /></div>
      <CashoutEffect amount={winAmount} curr={curr} animationsEnabled={animationsEnabled} /><h2 className="text-3xl font-black mb-10 text-white mt-4">Coinflip</h2>
      <div className="perspective-1000 mb-12 flex justify-center z-20 relative"><div className={`relative w-40 h-40 preserve-3d transition-transform duration-[1.5s] ease-in-out`} style={{ transform: `rotateY(${rotation}deg)` }}><div className="absolute inset-0 bg-gradient-to-tr from-yellow-600 to-yellow-400 rounded-full border-[8px] border-yellow-300 flex items-center justify-center text-6xl font-black text-yellow-900 shadow-[0_0_40px_rgba(250,204,21,0.5)] backface-hidden">О</div><div className="absolute inset-0 bg-gradient-to-tr from-gray-400 to-gray-200 rounded-full border-[8px] border-gray-100 flex items-center justify-center text-6xl font-black text-gray-800 shadow-[0_0_40px_rgba(156,163,175,0.5)] backface-hidden rotate-y-180">Р</div></div></div>
      <div className="flex gap-4 mb-6 z-20 relative"><button onClick={() => setSide('heads')} disabled={flipping} className={`flex-1 py-4 rounded-2xl font-black text-lg transition shadow-md ${side === 'heads' ? 'bg-yellow-500 text-yellow-900 scale-105' : 'bg-[#1a1a24] text-gray-500'}`}>Орёл</button><button onClick={() => setSide('tails')} disabled={flipping} className={`flex-1 py-4 rounded-2xl font-black text-lg transition shadow-md ${side === 'tails' ? 'bg-gray-300 text-gray-800 scale-105' : 'bg-[#1a1a24] text-gray-500'}`}>Решка</button></div>
      <div className="flex bg-[#1a1a24] rounded-2xl border border-gray-700/50 mb-4 focus-within:border-yellow-500 overflow-hidden relative z-20"><span className="pl-4 flex items-center text-gray-500 font-bold">{curr.symbol}</span><input type="number" value={bet} onChange={e => setBet(Number(e.target.value))} disabled={flipping} className="w-full bg-transparent text-white p-4 outline-none font-bold text-center text-xl" /></div>
      <button onClick={play} disabled={flipping || balance < bet} className="w-full py-5 bg-yellow-500 rounded-2xl font-black text-yellow-900 text-xl hover:bg-yellow-400 active:scale-95 transition shadow-[0_0_20px_rgba(234,179,8,0.4)] disabled:opacity-50 disabled:shadow-none relative z-20">{flipping ? 'ЛЕТИТ...' : 'ПОДБРОСИТЬ (x1.95)'}</button>
    </div>
  );
};

const StairsGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode, animationsEnabled }) => {
  const [bet, setBet] = useState(10 * curr.rate); const [minesCount, setMinesCount] = useState(1); const [gameState, setGameState] = useState('idle'); const [currentRow, setCurrentRow] = useState(0); const [grid, setGrid] = useState(Array(7).fill().map(() => Array(5).fill({ revealed: false, isMine: false }))); const [winAmount, setWinAmount] = useState(null); const rows = 7; const cols = 5;
  const getMultiplier = (step) => { if(step === 0) return 1.0; let mult = 1.0; for(let i=0; i<step; i++) mult *= (cols / (cols - minesCount)); return (mult * 0.99).toFixed(2); };
  const startGame = () => { if (bet > balance || bet <= 0) return; setBalance(prev => prev - bet); setGameState('playing'); setCurrentRow(0); setGrid(Array(7).fill().map(() => Array(5).fill({ revealed: false, isMine: false }))); };
  const cashout = () => { const win = bet * getMultiplier(currentRow); setGameState('won'); setBalance(prev => prev + win); setWinAmount(win); setTimeout(() => setWinAmount(null), 2500); };
  const pickCell = (col) => { if (gameState !== 'playing') return; let newGrid = [...grid]; let rowData = [...newGrid[currentRow]]; let mines = 0; while(mines < minesCount) { let rnd = Math.floor(Math.random() * cols); if(!rowData[rnd].isMine) { rowData[rnd] = { ...rowData[rnd], isMine: true }; mines++; } } const clickedMine = rowData[col].isMine; rowData = rowData.map((c, i) => i === col || clickedMine ? {...c, revealed: true} : c); newGrid[currentRow] = rowData; setGrid(newGrid); if (clickedMine) { setGameState('lost'); setGrid(newGrid.map(r => r.map(c => c.isMine ? {...c, revealed: true} : c))); } else { if (currentRow === rows - 1) { cashout(); } else { setCurrentRow(prev => prev + 1); } } };
  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full items-center justify-center min-h-[450px]">
        <div className="w-full lg:w-1/3 bg-gray-900/60 p-6 rounded-3xl border border-gray-800 flex flex-col min-h-[350px]">
          <div className="flex items-center justify-between mb-6">
             <h2 className="text-3xl font-black text-white">Лесенка</h2>
             <DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} />
          </div>
          <div className="flex bg-[#1a1a24] rounded-2xl border border-gray-700/50 mb-4 focus-within:border-cyan-500 overflow-hidden"><span className="pl-4 flex items-center text-gray-500 font-bold">{curr.symbol}</span><input type="number" value={bet} onChange={(e) => setBet(Number(e.target.value))} disabled={gameState === 'playing'} className="w-full bg-transparent text-white p-4 outline-none font-bold text-xl" /></div>
          <select value={minesCount} onChange={(e) => setMinesCount(Number(e.target.value))} disabled={gameState === 'playing'} className="w-full bg-[#1a1a24] text-white p-4 rounded-2xl border border-gray-700/50 outline-none font-bold mb-6 focus:border-cyan-500">{[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} шт. мин на ряд</option>)}</select>
          <div className="mt-auto">{gameState === 'playing' && currentRow > 0 ? ( <button onClick={cashout} className="w-full py-5 rounded-2xl font-black text-white text-xl bg-orange-500 hover:bg-orange-400 transition shadow-[0_0_20px_rgba(249,115,22,0.4)] active:scale-95">Забрать {curr.symbol}{(bet * getMultiplier(currentRow)).toFixed(curr.decimals)}</button> ) : ( <button onClick={startGame} disabled={bet > balance || gameState === 'playing'} className="w-full py-5 rounded-2xl font-black text-white text-xl bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-800 transition shadow-[0_0_20px_rgba(8,145,178,0.4)] active:scale-95 disabled:shadow-none">Играть</button> )}</div>
        </div>
        <div className="w-full lg:w-2/3 flex flex-col-reverse items-center justify-center bg-[#0f0f13] rounded-3xl border border-gray-800 p-8 gap-3 relative shadow-2xl overflow-hidden"><CashoutEffect amount={winAmount} curr={curr} animationsEnabled={animationsEnabled} />{grid.map((row, rIdx) => { const isActive = gameState === 'playing' && currentRow === rIdx; const isPast = gameState === 'playing' && currentRow > rIdx; return ( <div key={rIdx} className={`flex gap-3 p-3 rounded-2xl transition-all duration-300 z-20 ${isActive ? 'bg-cyan-500/10 border border-cyan-500/50 scale-[1.05] shadow-[0_0_20px_rgba(6,182,212,0.2)] animate-[pulse_2s_ease-in-out_infinite]' : 'border border-transparent'}`}> {row.map((cell, cIdx) => ( <button key={cIdx} onClick={() => isActive ? pickCell(cIdx) : null} disabled={!isActive} className={`w-14 h-12 md:w-16 md:h-14 rounded-xl flex items-center justify-center font-black text-2xl transition-all border-b-4 ${!cell.revealed ? (isActive ? 'bg-cyan-600 cursor-pointer border-cyan-700 hover:-translate-y-1 hover:bg-cyan-500' : isPast ? 'bg-emerald-500/20 border-transparent opacity-50' : 'bg-gray-800 border-gray-900') : cell.isMine ? `bg-rose-500 border-rose-700 ${animationsEnabled ? 'animate-explode' : ''}` : `bg-emerald-500 border-emerald-700 ${animationsEnabled ? 'animate-bounce-in' : ''}`}`}> {cell.revealed ? (cell.isMine ? '💣' : '💎') : (isActive ? '?' : (isPast && !cell.revealed ? '✓' : ''))} </button> ))} <div className={`w-16 flex items-center justify-end text-sm font-black ${isActive ? 'text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]' : 'text-gray-600'}`}>x{getMultiplier(rIdx + 1)}</div> </div> ); })}</div>
    </div>
  );
};

const HiloGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode, animationsEnabled }) => {
  const [bet, setBet] = useState(10 * curr.rate); const [gameState, setGameState] = useState('idle'); const [currentCard, setCurrentCard] = useState(7); const [multiplier, setMultiplier] = useState(1.0); const [flipTrigger, setFlipTrigger] = useState(false); const [winAmount, setWinAmount] = useState(null);
  const getCardName = (val) => ({1: 'A', 11: 'J', 12: 'Q', 13: 'K'}[val] || val.toString()); const getOdds = (card, type) => { let count = type === 'high' ? 14 - card : card; return count === 0 ? 1.0 : (13 / count * 0.96); };
  const startGame = () => { if (bet > balance || bet <= 0) return; setBalance(prev => prev - bet); setGameState('playing'); triggerFlip(Math.floor(Math.random() * 13) + 1); setMultiplier(1.0); };
  const cashout = () => { const win = bet * multiplier; setGameState('won'); setBalance(prev => prev + win); setWinAmount(win); setTimeout(() => setWinAmount(null), 2500); };
  const triggerFlip = (newCard) => { setFlipTrigger(true); setTimeout(() => { setCurrentCard(newCard); setFlipTrigger(false); }, 300); };
  const guess = (type) => { if (gameState !== 'playing') return; const nextCard = Math.floor(Math.random() * 13) + 1; const isWin = (type === 'high' && nextCard >= currentCard) || (type === 'low' && nextCard <= currentCard); triggerFlip(nextCard); setTimeout(() => { if (isWin) { setMultiplier(prev => prev * getOdds(currentCard, type)); } else { setGameState('lost'); } }, 300); };
  const isRed = currentCard > 10 || currentCard === 1 || currentCard === 4 || currentCard === 6 || currentCard === 8;
  return (
     <div className="flex flex-col lg:flex-row gap-6 h-full items-start justify-center min-h-[450px]">
        <div className="w-full lg:w-1/3 bg-gray-900/60 p-6 rounded-3xl border border-gray-800 flex flex-col min-h-[350px]">
          <div className="flex items-center justify-between mb-6">
             <h2 className="text-3xl font-black text-white">HiLo</h2>
             <DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} />
          </div>
          <div className="flex bg-[#1a1a24] rounded-2xl border border-gray-700/50 mb-6 focus-within:border-purple-500 overflow-hidden"><span className="pl-4 flex items-center text-gray-500 font-bold">{curr.symbol}</span><input type="number" value={bet} onChange={(e) => setBet(Number(e.target.value))} disabled={gameState === 'playing'} className="w-full bg-transparent text-white p-4 outline-none font-bold text-xl" /></div>
          <div className="mt-auto">{gameState === 'playing' && multiplier > 1.0 ? ( <button onClick={cashout} className="w-full py-5 rounded-2xl font-black text-white text-xl bg-orange-500 hover:bg-orange-400 transition active:scale-95 shadow-[0_0_20px_rgba(249,115,22,0.4)]">Забрать {curr.symbol}{(bet * multiplier).toFixed(curr.decimals)}</button> ) : ( <button onClick={startGame} disabled={bet > balance || gameState === 'playing'} className="w-full py-5 rounded-2xl font-black text-white text-xl bg-purple-600 hover:bg-purple-500 disabled:bg-gray-800 transition active:scale-95 shadow-[0_0_20px_rgba(147,51,234,0.4)] disabled:shadow-none">Играть</button> )}</div>
        </div>
        
        <div className="w-full lg:w-2/3 flex flex-col items-center justify-center bg-[#0f0f13] rounded-3xl border border-gray-800 px-6 py-10 shadow-2xl h-auto min-h-[450px] gap-8 relative overflow-hidden">
           <CashoutEffect amount={winAmount} curr={curr} animationsEnabled={animationsEnabled} />
           <div className="text-sm font-black text-gray-500 bg-gray-900 px-6 py-2 rounded-full border border-gray-800 shadow-inner z-20">Множитель: <span className="text-white ml-2 text-lg">{multiplier.toFixed(2)}x</span></div>
           
           <div className="perspective-1000 z-20">
             <div className={`w-44 h-64 rounded-2xl preserve-3d transition-transform duration-500 ${flipTrigger ? 'rotate-y-180' : ''}`}>
                <div className={`absolute inset-0 bg-white rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.1)] border-[8px] backface-hidden ${gameState === 'lost' ? 'border-rose-500 rotate-6 scale-95' : 'border-gray-200'}`}>
                  <span className={`text-8xl font-black ${isRed ? 'text-red-600' : 'text-gray-900'}`}>{getCardName(currentCard)}</span>
                  <div className={`absolute top-4 left-4 text-3xl font-bold opacity-30 ${isRed ? 'text-red-600' : 'text-gray-900'}`}>{isRed ? '♥' : '♠'}</div>
                  <div className={`absolute bottom-4 right-4 text-3xl font-bold opacity-30 rotate-180 ${isRed ? 'text-red-600' : 'text-gray-900'}`}>{isRed ? '♥' : '♠'}</div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-800 rounded-2xl border-[8px] border-white shadow-2xl rotate-y-180 backface-hidden bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-90"></div>
             </div>
           </div>

           <div className="flex flex-wrap justify-center gap-4 sm:gap-6 z-20 w-full px-2">
              <button onClick={() => guess('high')} disabled={gameState !== 'playing'} className="flex flex-col items-center justify-center w-36 sm:w-40 py-4 sm:py-5 rounded-2xl font-black text-white bg-[#1a1a24] hover:bg-gray-800 border border-gray-700 transition-all disabled:opacity-50 active:scale-95 group">
                 <span className="text-emerald-400 text-5xl group-hover:-translate-y-2 transition-transform">↑</span>
                 <span className="mt-2 text-xs sm:text-sm tracking-wide">ВЫШЕ ИЛИ =</span>
                 <span className="text-xs sm:text-sm text-emerald-400 mt-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">x{getOdds(currentCard, 'high').toFixed(2)}</span>
              </button>
              <button onClick={() => guess('low')} disabled={gameState !== 'playing'} className="flex flex-col items-center justify-center w-36 sm:w-40 py-4 sm:py-5 rounded-2xl font-black text-white bg-[#1a1a24] hover:bg-gray-800 border border-gray-700 transition-all disabled:opacity-50 active:scale-95 group">
                 <span className="text-rose-400 text-5xl group-hover:translate-y-2 transition-transform">↓</span>
                 <span className="mt-2 text-xs sm:text-sm tracking-wide">НИЖЕ ИЛИ =</span>
                 <span className="text-xs sm:text-sm text-rose-400 mt-2 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">x{getOdds(currentCard, 'low').toFixed(2)}</span>
              </button>
           </div>
        </div>
     </div>
  );
};

// --- ROULETTE GAME ---
const WHEEL_NUMBERS = [0, 1, 8, 2, 9, 3, 10, 4, 11, 5, 12, 6, 13, 7, 14];
const getRouletteColor = (n) => n === 0 ? 'green' : (n >= 1 && n <= 7 ? 'red' : 'black');

const RouletteGame = ({ balance, setBalance, curr, isDemoMode, setIsDemoMode, animationsEnabled }) => {
  const [betAmount, setBetAmount] = useState(10 * curr.rate);
  const [gameState, setGameState] = useState('waiting'); // waiting, rolling, finished
  const [timeLeft, setTimeLeft] = useState(15.0);
  const [rotation, setRotation] = useState(0);
  const [winNumber, setWinNumber] = useState(null);
  const [history, setHistory] = useState([1, 14, 0, 8, 5, 3, 1, 12, 9]);
  const [winAmount, setWinAmount] = useState(null);
  
  const [myBets, setMyBets] = useState({ red: 0, green: 0, black: 0 });
  const [fakeBets, setFakeBets] = useState({ red: [], green: [], black: [] });

  // РЕШЕНИЕ ПРОБЛЕМЫ: Используем Ref для актуальных ставок, чтобы избежать потери данных в таймерах
  const myBetsRef = useRef(myBets);
  useEffect(() => { myBetsRef.current = myBets; }, [myBets]);
  
  const rotationRef = useRef(rotation);
  useEffect(() => { rotationRef.current = rotation; }, [rotation]);

  // Генерация фейковых ставок для атмосферы
  useEffect(() => {
    if (gameState !== 'waiting') return;
    const interval = setInterval(() => {
      if (Math.random() > 0.4) {
        const rnd = Math.random();
        const chosenColor = rnd > 0.94 ? 'green' : (rnd > 0.47 ? 'red' : 'black');
        const amount = (Math.random() * 300 * curr.rate + (1 * curr.rate)).toFixed(curr.decimals);
        setFakeBets(prev => ({
          ...prev,
          [chosenColor]: [{ user: `User_${Math.floor(Math.random()*8999+1000)}`, amount }, ...prev[chosenColor]].slice(0, 8)
        }));
      }
    }, 800);
    return () => clearInterval(interval);
  }, [gameState, curr]);

  const processResults = useCallback((winner) => {
    const winColor = getRouletteColor(winner);
    let totalWin = 0;
    const currentBets = myBetsRef.current; // Берем из рефа
    
    // Считаем сколько выиграл игрок
    if (winColor === 'red' && currentBets.red > 0) totalWin += currentBets.red * 2;
    if (winColor === 'black' && currentBets.black > 0) totalWin += currentBets.black * 2;
    if (winColor === 'green' && currentBets.green > 0) totalWin += currentBets.green * 14;

    if (totalWin > 0) {
      setWinAmount(totalWin);
      setBalance(prev => prev + totalWin); // Начисляем деньги
    }
    
    setHistory(prev => [winner, ...prev].slice(0, 12));
    
    // Сброс для следующего раунда через паузу
    setTimeout(() => {
      setMyBets({ red: 0, green: 0, black: 0 });
      setFakeBets({ red: [], green: [], black: [] });
      setWinAmount(null);
      setTimeLeft(15.0);
      setGameState('waiting');
    }, 4000);
  }, [setBalance]);

  const startRoll = useCallback(() => {
    setGameState('rolling');
    setWinAmount(null);
    const targetIndex = Math.floor(Math.random() * WHEEL_NUMBERS.length);
    const targetNumber = WHEEL_NUMBERS[targetIndex];
    
    const baseSpins = 360 * 6; // 6 полных оборотов
    const segmentAngle = 360 / 15;
    const currentMod = rotationRef.current % 360;
    const targetMod = 360 - (targetIndex * segmentAngle);
    const randomJitter = (Math.random() - 0.5) * (segmentAngle * 0.7); 
    
    const newRotation = rotationRef.current + baseSpins + (targetMod - currentMod) + randomJitter;
    setRotation(newRotation);
    setWinNumber(targetNumber);

    // Завершение вращения
    setTimeout(() => {
      setGameState('finished');
      processResults(targetNumber);
    }, animationsEnabled ? 5000 : 300);
  }, [animationsEnabled, processResults]);

  // Таймер до старта
  useEffect(() => {
    let timer;
    if (gameState === 'waiting') {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 0.1) return 0;
          return prev - 0.1;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [gameState]);

  // Триггер старта вынесен сюда
  useEffect(() => {
    if (gameState === 'waiting' && timeLeft === 0) {
      startRoll();
    }
  }, [gameState, timeLeft, startRoll]);

  const placeBet = (color) => {
    if (gameState !== 'waiting' || betAmount <= 0 || betAmount > balance) return;
    setBalance(prev => prev - betAmount);
    setMyBets(prev => ({ ...prev, [color]: prev[color] + betAmount }));
  };

  const handleQuickBet = (action) => {
    let val = betAmount;
    if (action === 'min') val = 1 * curr.rate;
    else if (action === 'max') val = balance;
    else if (action === 'x2') val *= 2;
    else if (action === '1/2') val /= 2;
    else val += Number(action) * curr.rate;
    setBetAmount(Math.max(0.1, Math.min(val, balance)));
  };

  const getFullTotal = (color) => {
    const fakeSum = fakeBets[color].reduce((a, b) => a + Number(b.amount), 0);
    return fakeSum + myBets[color];
  };

  const BetColumn = ({ color, title, mult }) => (
    <div className="flex-1 flex flex-col min-h-0 bg-[#0f0f13] border-b border-gray-800 last:border-0 overflow-hidden">
      <div className="px-4 py-2.5 bg-[#16161e] border-b border-gray-800 flex justify-between items-center shrink-0">
         <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${color === 'red' ? 'bg-red-500' : color === 'green' ? 'bg-emerald-500' : 'bg-gray-400'}`}></div>
            <span className={`text-[10px] font-black uppercase tracking-tighter ${color === 'red' ? 'text-red-500' : color === 'green' ? 'text-emerald-500' : 'text-gray-400'}`}>
              {title} (x{mult})
            </span>
         </div>
         <span className="text-[10px] font-bold text-gray-500">{curr.symbol}{getFullTotal(color).toFixed(curr.decimals)}</span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        {myBets[color] > 0 && (
          <div className="flex justify-between items-center bg-indigo-500/10 p-1.5 rounded border border-indigo-500/20 animate-pulse">
            <span className="text-[10px] text-indigo-300 font-bold">ВЫ</span>
            <span className="text-[10px] font-black text-white">{curr.symbol}{myBets[color].toFixed(curr.decimals)}</span>
          </div>
        )}
        {fakeBets[color].map((b, i) => (
          <div key={i} className="flex justify-between items-center bg-white/5 p-1.5 rounded">
            <span className="text-[9px] text-gray-500">{b.user}</span>
            <span className="text-[9px] font-bold text-gray-400">{curr.symbol}{b.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[750px] lg:h-[600px] w-full">
      {/* Левая панель ставок */}
      <div className="w-full lg:w-64 bg-gray-900/40 rounded-3xl border border-gray-800 flex flex-col overflow-hidden shrink-0 h-[300px] lg:h-full">
         <div className="p-4 border-b border-gray-800 flex items-center justify-between">
            <h3 className="text-sm font-black text-white flex items-center gap-2 uppercase tracking-widest"><Disc size={16}/> Roulette</h3>
            <DemoToggle isDemo={isDemoMode} setIsDemo={setIsDemoMode} />
         </div>
         <BetColumn color="red" title="Красное" mult={2} />
         <BetColumn color="black" title="Черное" mult={2} />
         <BetColumn color="green" title="Зеленое" mult={14} />
      </div>

      {/* Центр: Колесо */}
      <div className="flex-1 bg-[#0f0f13] border border-gray-800 rounded-3xl flex flex-col relative overflow-hidden p-6">
        <CashoutEffect amount={winAmount} curr={curr} animationsEnabled={animationsEnabled} />

        {/* История вверху */}
        <div className="flex justify-center gap-1.5 mb-6 overflow-hidden">
          {history.map((n, i) => (
            <div key={i} className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-white shrink-0 border border-white/5 ${getRouletteColor(n) === 'red' ? 'bg-red-600' : getRouletteColor(n) === 'black' ? 'bg-gray-800' : 'bg-emerald-600'}`}>
              {n}
            </div>
          ))}
        </div>

        {/* Само Колесо */}
        <div className="flex-1 flex flex-col items-center justify-center relative">
          <div className="relative w-56 h-56 md:w-80 md:h-80">
            {/* Указатель */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-4 z-40">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#facc15" stroke="#854d0e" strokeWidth="2"><path d="M12 21l-8-12h16z"/></svg>
            </div>

            {/* SVG Wheel */}
            <svg viewBox="-100 -100 200 200" className="w-full h-full relative z-10" 
              style={{ 
                transform: `rotate(${rotation}deg)`, 
                transition: gameState === 'rolling' && animationsEnabled ? 'transform 5s cubic-bezier(0.1, 0, 0.1, 1)' : 'none' 
              }}>
              <circle cx="0" cy="0" r="98" fill="#0c0c10" stroke="#1f2937" strokeWidth="1" />
              {WHEEL_NUMBERS.map((num, i) => {
                const angle = 360 / 15;
                const start = (i * angle - 90 - angle/2) * Math.PI / 180;
                const end = ((i + 1) * angle - 90 - angle/2) * Math.PI / 180;
                const x1 = 96 * Math.cos(start);
                const y1 = 96 * Math.sin(start);
                const x2 = 96 * Math.cos(end);
                const y2 = 96 * Math.sin(end);
                const d = `M 0 0 L ${x1} ${y1} A 96 96 0 0 1 ${x2} ${y2} Z`;
                const color = num === 0 ? '#10b981' : (num <= 7 ? '#dc2626' : '#1f2937');
                const textAngle = i * angle - 90;
                const tx = 76 * Math.cos(textAngle * Math.PI / 180);
                const ty = 76 * Math.sin(textAngle * Math.PI / 180);
                return (
                  <g key={i}>
                    <path d={d} fill={color} stroke="#0c0c10" strokeWidth="1.5" />
                    <text x={tx} y={ty} fill="white" fontSize="11" fontWeight="900" textAnchor="middle" dominantBaseline="middle" transform={`rotate(${textAngle + 90}, ${tx}, ${ty})`}>
                      {num}
                    </text>
                  </g>
                )
              })}
              <circle cx="0" cy="0" r="45" fill="#0c0c10" stroke="#374151" strokeWidth="2" />
            </svg>

            {/* Текст в центре */}
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
              <div className="bg-[#0c0c10] w-28 h-28 md:w-36 md:h-36 rounded-full flex flex-col items-center justify-center shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] border border-white/5">
                {gameState === 'waiting' && (
                  <>
                    <span className="text-[9px] text-gray-500 font-black uppercase tracking-tighter">Начало</span>
                    <span className="text-xl md:text-3xl font-black text-white">{timeLeft.toFixed(1)}</span>
                  </>
                )}
                {gameState === 'rolling' && (
                  <div className="flex flex-col items-center">
                    <RefreshCw className="text-gray-600 animate-spin mb-1" size={24} />
                    <span className="text-[10px] text-gray-500 font-bold uppercase">Вращение</span>
                  </div>
                )}
                {gameState === 'finished' && (
                  <div className="flex flex-col items-center animate-bounce-in">
                    <span className={`text-4xl md:text-6xl font-black ${getRouletteColor(winNumber) === 'red' ? 'text-red-500' : getRouletteColor(winNumber) === 'black' ? 'text-gray-400' : 'text-emerald-500'}`}>
                      {winNumber}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Контролы снизу */}
        <div className="w-full bg-[#16161e] p-4 rounded-2xl border border-gray-800 mt-6 shadow-xl">
           <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="flex bg-[#0c0c10] rounded-xl border border-gray-700 focus-within:border-indigo-500 transition-colors flex-1 overflow-hidden">
                <span className="pl-3 flex items-center text-gray-500 font-bold">{curr.symbol}</span>
                <input type="number" value={betAmount} onChange={e => setBetAmount(Number(e.target.value))} className="w-full bg-transparent text-white p-2.5 outline-none font-bold text-center" />
              </div>
              <div className="flex flex-wrap gap-1 items-center justify-center">
                {['min', 'x2', '1/2', 'max'].map(b => (
                   <button key={b} onClick={() => handleQuickBet(b)} className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-[10px] font-black rounded-lg uppercase transition-all active:scale-95">
                     {b}
                   </button>
                ))}
              </div>
           </div>
           
           <div className="flex gap-2 h-14">
             <button onClick={() => placeBet('red')} disabled={gameState !== 'waiting' || balance < betAmount} className="flex-1 bg-red-600 hover:bg-red-500 rounded-xl font-black text-white text-xs shadow-lg shadow-red-900/20 transition-all active:scale-95 disabled:opacity-50">
               X2 КРАСНОЕ
             </button>
             <button onClick={() => placeBet('green')} disabled={gameState !== 'waiting' || balance < betAmount} className="flex-1 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-black text-white text-xs shadow-lg shadow-emerald-900/20 transition-all active:scale-95 disabled:opacity-50">
               X14 ЗЕЛЕНОЕ
             </button>
             <button onClick={() => placeBet('black')} disabled={gameState !== 'waiting' || balance < betAmount} className="flex-1 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl font-black text-white text-xs shadow-lg transition-all active:scale-95 disabled:opacity-50">
               X2 ЧЕРНОЕ
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- РЕАЛИСТИЧНАЯ МОДАЛКА КОШЕЛЬКА ---
const WalletModal = ({ isOpen, onClose, realBalance, setRealBalance, curr }) => {
  const [tab, setTab] = useState('deposit'); // 'deposit' | 'withdraw'
  const [method, setMethod] = useState('card');
  const [amount, setAmount] = useState('');
  const [details, setDetails] = useState('');
  
  // 'idle' | 'processing' | 'success'
  const [txState, setTxState] = useState('idle');

  if (!isOpen) return null;

  const handleTransaction = () => {
     if (!amount || Number(amount) <= 0) return;
     if (tab === 'withdraw' && Number(amount) > realBalance) return;
     
     setTxState('processing');
     setTimeout(() => {
        if (tab === 'deposit') {
           setRealBalance(b => b + Number(amount));
        } else {
           setRealBalance(b => b - Number(amount));
        }
        setTxState('success');
        setTimeout(() => {
           setTxState('idle');
           setAmount('');
           setDetails('');
           onClose();
        }, 2500);
     }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-[#111116] border border-gray-800 rounded-[2.5rem] w-full max-w-md p-8 relative shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden">
        
        {/* Кнопка закрытия */}
        <button onClick={onClose} disabled={txState !== 'idle'} className="absolute top-6 right-6 text-gray-500 hover:text-white transition disabled:opacity-0"><X size={24}/></button>
        
        <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
          <Wallet size={28} className="text-emerald-500" /> Кошелек
        </h2>

        {txState === 'processing' && (
           <div className="absolute inset-0 bg-[#111116] z-10 flex flex-col items-center justify-center animate-in fade-in">
              <Loader2 size={64} className="text-emerald-500 animate-spin mb-4" />
              <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Обработка транзакции...</p>
           </div>
        )}

        {txState === 'success' && (
           <div className="absolute inset-0 bg-emerald-600 z-10 flex flex-col items-center justify-center animate-in fade-in">
              <CheckCircle2 size={80} className="text-white mb-4 animate-bounce-in" />
              <p className="text-white font-black uppercase tracking-widest text-xl">Успешно!</p>
           </div>
        )}

        {/* Текущий реальный баланс */}
        <div className="bg-[#0c0c10] p-4 rounded-2xl border border-gray-800 text-center mb-6 shadow-inner flex items-center justify-between px-6">
           <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Реальный счет</span>
           <span className="text-2xl font-black text-emerald-400 tracking-tight">{curr.symbol}{realBalance.toFixed(curr.decimals)}</span>
        </div>

        {/* Вкладки */}
        <div className="flex bg-[#1a1a24] rounded-2xl p-1.5 mb-6 border border-gray-800">
           <button onClick={() => setTab('deposit')} className={`flex-1 py-3 rounded-xl font-black text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${tab === 'deposit' ? 'bg-gray-800 text-white shadow-md' : 'text-gray-500 hover:text-gray-300'}`}>
              <ArrowDownToLine size={16} /> Пополнить
           </button>
           <button onClick={() => setTab('withdraw')} className={`flex-1 py-3 rounded-xl font-black text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${tab === 'withdraw' ? 'bg-gray-800 text-white shadow-md' : 'text-gray-500 hover:text-gray-300'}`}>
              <ArrowUpFromLine size={16} /> Вывести
           </button>
        </div>

        {/* Форма Депозита / Вывода */}
        <div className="space-y-5">
           
           {/* Выбор метода */}
           <div>
              <label className="text-xs text-gray-500 block uppercase font-bold mb-2 tracking-widest">Способ оплаты</label>
              <div className="grid grid-cols-2 gap-3">
                 <button onClick={() => setMethod('card')} className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${method === 'card' ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' : 'bg-[#1a1a24] border-gray-800 text-gray-500 hover:border-gray-600'}`}>
                    <CreditCard size={24} className="mb-2" />
                    <span className="text-xs font-bold uppercase">Банк. карта</span>
                 </button>
                 <button onClick={() => setMethod('crypto')} className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${method === 'crypto' ? 'bg-orange-500/10 border-orange-500 text-orange-400' : 'bg-[#1a1a24] border-gray-800 text-gray-500 hover:border-gray-600'}`}>
                    <Bitcoin size={24} className="mb-2" />
                    <span className="text-xs font-bold uppercase">Криптовалюта</span>
                 </button>
              </div>
           </div>

           {/* Реквизиты (только для вывода) */}
           {tab === 'withdraw' && (
              <div>
                 <label className="text-xs text-gray-500 block uppercase font-bold mb-2 tracking-widest">{method === 'card' ? 'Номер карты' : 'Адрес кошелька'}</label>
                 <input type="text" value={details} onChange={e => setDetails(e.target.value)} placeholder={method === 'card' ? '0000 0000 0000 0000' : '0x...'} className="w-full bg-[#1a1a24] text-white p-4 rounded-2xl border border-gray-800 outline-none font-medium focus:border-emerald-500 transition-colors" />
              </div>
           )}

           {/* Сумма */}
           <div>
              <label className="text-xs text-gray-500 block uppercase font-bold mb-2 tracking-widest">Сумма ({curr.symbol})</label>
              <div className="flex bg-[#1a1a24] rounded-2xl border border-gray-800 focus-within:border-emerald-500 overflow-hidden mb-3">
                 <span className="pl-4 flex items-center text-gray-500 font-bold">{curr.symbol}</span>
                 <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className="w-full bg-transparent text-white p-4 outline-none font-bold text-lg" />
                 {tab === 'withdraw' && (
                   <button onClick={() => setAmount(realBalance.toString())} className="pr-4 text-emerald-500 font-bold text-xs uppercase hover:text-emerald-400">Макс</button>
                 )}
              </div>

              {/* Быстрые суммы (только для депозита) */}
              {tab === 'deposit' && (
                <div className="flex gap-2">
                   {[10, 50, 100].map(val => (
                      <button key={val} onClick={() => setAmount((val * curr.rate).toFixed(curr.decimals))} className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-xs font-bold transition">+{val}</button>
                   ))}
                </div>
              )}
           </div>

           {/* Кнопка действия */}
           <button 
              onClick={handleTransaction} 
              disabled={!amount || Number(amount) <= 0 || (tab === 'withdraw' && (Number(amount) > realBalance || !details))}
              className={`w-full py-5 rounded-2xl font-black text-white text-lg tracking-wide transition-all active:scale-95 shadow-lg ${tab === 'deposit' ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20' : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20'} disabled:opacity-50 disabled:shadow-none disabled:active:scale-100`}
           >
              {tab === 'deposit' ? 'ПОПОЛНИТЬ' : 'ВЫВЕСТИ'}
           </button>
        </div>

      </div>
    </div>
  );
};

// --- МОДАЛКА ПРОФИЛЯ (НАСТРОЙКИ) ---
const ProfileModal = ({ 
   isOpen, onClose, 
   username, setUsername, 
   currencyCode, handleCurrencyChange, 
   soundEnabled, setSoundEnabled,
   avatar, setAvatar,
   language, setLanguage,
   privacyMode, setPrivacyMode,
   animationsEnabled, setAnimationsEnabled
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-[#111116] border border-gray-800 rounded-[2.5rem] w-full max-w-md p-8 relative shadow-[0_0_50px_rgba(0,0,0,0.8)] max-h-[90vh] overflow-y-auto custom-scrollbar">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition"><X size={24}/></button>
        <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3"><Settings size={28} className="text-indigo-500" /> Профиль</h2>
        
        <div className="space-y-6">

           {/* Аватар */}
           <div>
              <label className="text-xs text-gray-500 block uppercase font-bold mb-2 tracking-widest flex items-center gap-1"><Smile size={14}/> Выбор аватара</label>
              <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
                 {AVATARS.map(av => (
                    <button key={av} onClick={() => setAvatar(av)} className={`w-12 h-12 shrink-0 rounded-2xl text-2xl flex items-center justify-center transition-all ${avatar === av ? 'bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.5)] border-2 border-white' : 'bg-[#1a1a24] hover:bg-gray-800 border-2 border-transparent'}`}>
                       {av}
                    </button>
                 ))}
              </div>
           </div>

           {/* Никнейм */}
           <div>
              <label className="text-xs text-gray-500 block uppercase font-bold mb-2 tracking-widest">Отображаемое имя</label>
              <div className="flex bg-[#1a1a24] rounded-2xl border border-gray-700/50 focus-within:border-indigo-500 overflow-hidden px-4">
                <User size={18} className="text-gray-500 my-auto mr-2" />
                <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-transparent text-white py-4 outline-none font-bold" />
              </div>
           </div>

           {/* Валюта и Язык в два столбца */}
           <div className="flex gap-4">
              <div className="flex-1">
                 <label className="text-xs text-gray-500 block uppercase font-bold mb-2 tracking-widest flex items-center gap-1"><Wallet size={14}/> Валюта</label>
                 <select value={currencyCode} onChange={e => handleCurrencyChange(e.target.value)} className="w-full bg-[#1a1a24] text-white p-4 rounded-2xl border border-gray-700/50 outline-none font-bold focus:border-indigo-500 transition-colors appearance-none cursor-pointer">
                   {Object.keys(CURRENCIES).map(code => (
                     <option key={code} value={code}>{code} ({CURRENCIES[code].symbol})</option>
                   ))}
                 </select>
              </div>
              <div className="flex-1">
                 <label className="text-xs text-gray-500 block uppercase font-bold mb-2 tracking-widest flex items-center gap-1"><Globe size={14}/> Язык</label>
                 <select value={language} onChange={e => setLanguage(e.target.value)} className="w-full bg-[#1a1a24] text-white p-4 rounded-2xl border border-gray-700/50 outline-none font-bold focus:border-indigo-500 transition-colors appearance-none cursor-pointer">
                   {LANGUAGES.map(lang => (
                     <option key={lang.code} value={lang.code}>{lang.name}</option>
                   ))}
                 </select>
              </div>
           </div>

           {/* Разделитель */}
           <div className="w-full h-px bg-gray-800/80 my-2"></div>

           {/* Переключатели */}
           <div className="space-y-3">
              {/* Звук */}
              <div className="flex items-center justify-between bg-[#1a1a24] p-4 rounded-2xl border border-gray-700/50 hover:bg-gray-800/50 transition">
                 <div className="flex items-center gap-3">
                   {soundEnabled ? <Volume2 className="text-emerald-500" /> : <VolumeX className="text-gray-500" />}
                   <span className="font-bold text-gray-300 text-sm">Звуковые эффекты</span>
                 </div>
                 <button onClick={() => setSoundEnabled(!soundEnabled)} className={`w-14 h-8 rounded-full transition-colors relative ${soundEnabled ? 'bg-emerald-500' : 'bg-gray-700'}`}>
                    <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all ${soundEnabled ? 'left-7' : 'left-1'}`} />
                 </button>
              </div>
              
              {/* Анимации */}
              <div className="flex items-center justify-between bg-[#1a1a24] p-4 rounded-2xl border border-gray-700/50 hover:bg-gray-800/50 transition">
                 <div className="flex items-center gap-3">
                   <Sparkles className={animationsEnabled ? "text-pink-500" : "text-gray-500"} />
                   <span className="font-bold text-gray-300 text-sm">Красивые анимации</span>
                 </div>
                 <button onClick={() => setAnimationsEnabled(!animationsEnabled)} className={`w-14 h-8 rounded-full transition-colors relative ${animationsEnabled ? 'bg-pink-500' : 'bg-gray-700'}`}>
                    <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all ${animationsEnabled ? 'left-7' : 'left-1'}`} />
                 </button>
              </div>

              {/* Приватный режим */}
              <div className="flex items-center justify-between bg-[#1a1a24] p-4 rounded-2xl border border-gray-700/50 hover:bg-gray-800/50 transition">
                 <div className="flex items-center gap-3">
                   {privacyMode ? <EyeOff className="text-orange-500" /> : <Eye className="text-gray-500" />}
                   <span className="font-bold text-gray-300 text-sm">Скрыть баланс</span>
                 </div>
                 <button onClick={() => setPrivacyMode(!privacyMode)} className={`w-14 h-8 rounded-full transition-colors relative ${privacyMode ? 'bg-orange-500' : 'bg-gray-700'}`}>
                    <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all ${privacyMode ? 'left-7' : 'left-1'}`} />
                 </button>
              </div>
           </div>
           
           <button onClick={onClose} className="w-full py-5 mt-4 rounded-2xl bg-indigo-600 text-white font-black hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.4)] active:scale-95 transition tracking-wide text-lg">Сохранить настройки</button>
        </div>
      </div>
    </div>
  );
};

// --- ГЛАВНЫЙ КОМПОНЕНТ APP ---
export default function App() {
  const [activeGame, setActiveGame] = useState('roulette');
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // Глобальные стейты пользователя и настроек
  const [username, setUsername] = useState('Игрок_777');
  const [avatar, setAvatar] = useState('🧑‍🚀');
  const [language, setLanguage] = useState('RU');
  const [currencyCode, setCurrencyCode] = useState('USD');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [privacyMode, setPrivacyMode] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  // СИСТЕМА ДВУХ СЧЕТОВ:
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [realBalance, setRealBalance] = useState(0.00); 
  const [demoBalance, setDemoBalance] = useState(10000.00); 

  const curr = CURRENCIES[currencyCode];

  // Определяем активный баланс для игр
  const activeBalance = isDemoMode ? demoBalance : realBalance;
  const setActiveBalance = isDemoMode ? setDemoBalance : setRealBalance;

  // Смена валюты: пересчитываем ОБА баланса
  const handleCurrencyChange = (newCode) => {
     const oldRate = CURRENCIES[currencyCode].rate;
     const newRate = CURRENCIES[newCode].rate;
     
     setRealBalance(b => (b / oldRate) * newRate);
     setDemoBalance(b => (b / oldRate) * newRate);
     setCurrencyCode(newCode);
  };

  const [chatMessages, setChatMessages] = useState([
    { user: 'Admin', text: 'Добро пожаловать в Luck-X! Все игры снова доступны, а также добавлена рулетка! 🎉', color: 'text-emerald-400', avatar: '🤖' },
    { user: 'SlotKing', text: 'Ура, вернули слоты и мины! Спасибо!', color: 'text-pink-400', avatar: '🦊' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), [chatMessages]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { user: username, text: chatInput, color: 'text-white', avatar: avatar }]);
    setChatInput('');
  };

  return (
    <div className={`h-screen w-full bg-[#0a0a0c] text-gray-200 flex overflow-hidden font-sans select-none ${!animationsEnabled ? '[&_*]:!transition-none' : ''}`}>
      
      {/* Левое меню */}
      <aside className="w-20 lg:w-64 bg-[#111116] border-r border-gray-800/50 flex flex-col z-20 transition-all shadow-2xl">
        <div className="h-20 flex items-center px-6 border-b border-gray-800/50 bg-[#0c0c10]">
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 tracking-tighter drop-shadow-md">LUCK-X</span>
        </div>
        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">
          {[
            { id: 'slots', name: 'Slots', icon: <RefreshCw size={20}/>, color: 'text-pink-500' },
            { id: 'plinko', name: 'Plinko', icon: <Disc size={20}/>, color: 'text-purple-500' },
            { id: 'crash', name: 'Crash', icon: <TrendingUp size={20}/>, color: 'text-orange-500' },
            { id: 'dice', name: 'Dice', icon: <Hash size={20}/>, color: 'text-indigo-500' },
            { id: 'mines', name: 'Mines', icon: <Grid size={20}/>, color: 'text-emerald-500' },
            { id: 'coin', name: 'Coinflip', icon: <Layers size={20}/>, color: 'text-yellow-500' },
            { id: 'stairs', name: 'Stairs', icon: <Icons.Stairs />, color: 'text-cyan-500' },
            { id: 'hilo', name: 'Hilo', icon: <Icons.Hilo />, color: 'text-red-500' },
            { id: 'roulette', name: 'Roulette', icon: <Icons.Roulette />, color: 'text-rose-500' },
          ].map(game => (
            <button key={game.id} onClick={() => setActiveGame(game.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 font-bold group ${activeGame === game.id ? 'bg-[#1a1a24] text-white shadow-xl border border-white/5 scale-105' : 'text-gray-500 hover:text-gray-200 hover:bg-white/5 hover:scale-[1.02]'}`}
            >
              <div className={activeGame === game.id ? game.color : 'group-hover:text-white transition-colors'}>{game.icon}</div>
              <span className="hidden lg:block">{game.name}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Основная зона */}
      <main className="flex-1 flex flex-col min-w-0 bg-gradient-to-br from-[#0a0a0c] via-[#111116] to-[#0a0a0c]">
        <header className="h-20 bg-[#111116]/80 backdrop-blur-xl border-b border-gray-800/50 flex items-center justify-between px-4 sm:px-8 z-10 sticky top-0 shadow-sm shrink-0">
          <h1 className="text-xl sm:text-2xl font-black text-white capitalize tracking-tight drop-shadow-md flex items-center gap-3">
             {activeGame}
             {isDemoMode && <span className="bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest hidden sm:block">Demo Mode</span>}
          </h1>
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Баланс / Кошелек */}
            <div onClick={() => setIsWalletOpen(true)} className="flex items-center bg-[#1a1a24] p-1.5 sm:pr-5 rounded-full border border-gray-800/50 cursor-pointer hover:border-emerald-500/50 transition-all group shadow-inner">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mr-2 sm:mr-3 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-md"><Wallet size={18}/></div>
              <div className="flex flex-col min-w-[70px]">
                <span className="hidden sm:block text-[10px] text-gray-500 font-black uppercase tracking-widest leading-none mb-1">
                   {isDemoMode ? 'Демо Счет' : 'Реальный Счет'}
                </span>
                <span className={`font-black text-white leading-none text-sm sm:text-base mr-2 sm:mr-0 ${privacyMode ? 'mt-1 text-lg tracking-[0.2em]' : ''}`}>
                   {privacyMode ? '***' : `${curr.symbol}${activeBalance.toFixed(curr.decimals)}`}
                </span>
              </div>
              <button className="hidden sm:block ml-3 w-8 h-8 rounded-full bg-emerald-500 text-white font-black hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all">+</button>
            </div>

            {/* Профиль */}
            <div onClick={() => setIsProfileOpen(true)} className="flex items-center gap-2 sm:gap-3 bg-[#1a1a24] p-1.5 sm:pr-4 rounded-full border border-gray-800/50 cursor-pointer hover:border-indigo-500/50 transition-all group shadow-inner pl-1.5 sm:pl-1.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md text-lg">
                {avatar}
              </div>
              <span className="font-bold text-sm hidden sm:block text-gray-300 truncate max-w-[100px]">{username}</span>
            </div>
          </div>
        </header>

        {/* Скроллируемая область для игры и ленты */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
          
          <div className={`max-w-7xl mx-auto ${animationsEnabled ? 'animate-in fade-in zoom-in-95 duration-500' : ''} mb-8`} key={currencyCode + (isDemoMode ? 'demo' : 'real') + activeGame}>
            {activeGame === 'slots' && <SlotsGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} animationsEnabled={animationsEnabled} />}
            {activeGame === 'plinko' && <PlinkoGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} />}
            {activeGame === 'crash' && <CrashGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} animationsEnabled={animationsEnabled} />}
            {activeGame === 'dice' && <DiceGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} animationsEnabled={animationsEnabled} />}
            {activeGame === 'mines' && <MinesGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} animationsEnabled={animationsEnabled} />}
            {activeGame === 'coin' && <CoinflipGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} animationsEnabled={animationsEnabled} />}
            {activeGame === 'stairs' && <StairsGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} animationsEnabled={animationsEnabled} />}
            {activeGame === 'hilo' && <HiloGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} animationsEnabled={animationsEnabled} />}
            {activeGame === 'roulette' && <RouletteGame balance={activeBalance} setBalance={setActiveBalance} curr={curr} isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} animationsEnabled={animationsEnabled} />}
          </div>
          
          {/* Прямой Эфир (Лента) */}
          <LiveFeed key={`feed-${currencyCode}`} curr={curr} />
        </div>
      </main>

      {/* Чат */}
      <aside className="hidden xl:flex w-80 bg-[#0f0f13] border-l border-gray-800/50 flex-col shadow-2xl relative z-30">
        <div className="h-20 border-b border-gray-800/50 flex items-center px-6 shrink-0 font-black text-white gap-2 bg-[#0c0c10] tracking-tight"><MessageCircle size={20} className="text-indigo-400"/> Общий чат</div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-[#0f0f13]">
          {chatMessages.map((msg, i) => (
            <div key={i} className={`text-sm bg-[#1a1a24] p-4 rounded-2xl border border-gray-800/50 shadow-sm ${animationsEnabled ? 'animate-in slide-in-from-right-4 duration-300' : ''}`}>
              <div className="flex items-center gap-2 mb-1">
                 <span className="text-lg">{msg.avatar}</span>
                 <span className={`font-black ${msg.color} text-[11px] uppercase tracking-wider`}>{msg.user}</span>
              </div>
              <span className="text-gray-300 font-medium leading-relaxed">{msg.text}</span>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
        <div className="p-4 bg-[#111116] border-t border-gray-800/50">
          <div className="flex bg-[#1a1a24] rounded-2xl overflow-hidden border border-gray-700/50 focus-within:border-indigo-500/50 shadow-inner">
            <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendMessage()} placeholder="Сообщение..." className="w-full bg-transparent text-sm text-white p-4 outline-none font-medium" />
            <button onClick={handleSendMessage} className="px-5 text-indigo-400 hover:text-white font-black transition-colors">➤</button>
          </div>
        </div>
      </aside>

      {/* Модалки */}
      <WalletModal 
         isOpen={isWalletOpen} onClose={() => setIsWalletOpen(false)} 
         realBalance={realBalance} setRealBalance={setRealBalance} 
         curr={curr} 
      />
      
      <ProfileModal 
         isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} 
         username={username} setUsername={setUsername}
         avatar={avatar} setAvatar={setAvatar}
         language={language} setLanguage={setLanguage}
         currencyCode={currencyCode} handleCurrencyChange={handleCurrencyChange}
         soundEnabled={soundEnabled} setSoundEnabled={setSoundEnabled}
         privacyMode={privacyMode} setPrivacyMode={setPrivacyMode}
         animationsEnabled={animationsEnabled} setAnimationsEnabled={setAnimationsEnabled}
      />

      {/* ГЛОБАЛЬНЫЕ СТИЛИ АНИМАЦИЙ */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-in { animation: fade-in 0.3s ease-out forwards; }
        
        /* Скроллбары */
        .custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #374151; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #4f46e5; }
        input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
        
        /* ЭФФЕКТ ЗАБРАТЬ ДЕНЬГИ */
        @keyframes cashoutText {
          0% { transform: scale(0.5) translateY(20px); opacity: 0; }
          20% { transform: scale(1.1) translateY(-10px); opacity: 1; }
          80% { transform: scale(1) translateY(-20px); opacity: 1; }
          100% { transform: scale(0.9) translateY(-40px); opacity: 0; }
        }
        .animate-cashout-text { animation: cashoutText 2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        
        @keyframes flyMoney {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(0.5); opacity: 0; }
          20% { opacity: 1; transform: translate(calc(-50% + var(--tx) * 0.2), calc(-50% + var(--ty) * 0.2)) rotate(calc(var(--r) * 0.2)) scale(1); }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) rotate(var(--r)) scale(1.5); opacity: 0; }
        }
        .animate-fly-money { animation: flyMoney 1.5s ease-out forwards; }
        
        @keyframes flashBg {
          0% { opacity: 0; }
          10% { opacity: 1; }
          100% { opacity: 0; }
        }
        .animate-flash-bg { animation: flashBg 0.8s ease-out forwards; }

        /* Анимация победы в слотах */
        @keyframes winFloat {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          30% { transform: translateY(-40px) scale(1.3); opacity: 1; }
          100% { transform: translateY(-100px) scale(1); opacity: 0; }
        }
        .animate-win-float { animation: winFloat 1.1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        
        /* Pop-in эффекты */
        @keyframes bounceIn {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounce-in { animation: bounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .animate-explode { animation: bounceIn 0.4s ease-out forwards; }
        
        /* Анимация Тряски (Crash) */
        @keyframes rocket-shake {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-1px, 1.5px); }
          50% { transform: translate(1px, -1px); }
          75% { transform: translate(1.5px, 1px); }
        }
        .animate-rocket-shake { animation: rocket-shake 0.1s infinite; }
        
        /* Космические звезды (Crash) */
        @keyframes move-stars {
          from { background-position: 0 0; }
          to { background-position: -200px 200px; }
        }
        .animate-stars { animation: move-stars 3s linear infinite; }

        /* Сканер (Dice) */
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(224px); }
        }

        /* 3D Перевороты (Mines, Hilo, Coinflip) */
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}} />
    </div>
  );
}