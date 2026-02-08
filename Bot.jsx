import React, { useState, useEffect, useRef } from 'react';
import {
    Home, Briefcase, Car, User, CreditCard,
    ChevronRight, Star, Wallet, Activity,
    CheckCircle2, XCircle, ArrowLeft, Clock,
    MoreHorizontal, Trophy, Landmark, TrendingUp,
    Edit2, Camera, Shield, Zap, Lock, Package, Gift,
    Dices, Disc, Coins, RotateCcw, History
} from 'lucide-react';

// --- КОНФИГУРАЦИЯ ДАННЫХ ---

const AVATARS = [
    "https://via.placeholder.com/150/1d4ed8/ffffff?text=User1",
    "https://via.placeholder.com/150/7e22ce/ffffff?text=User2",
    "https://via.placeholder.com/150/047857/ffffff?text=User3",
    "https://via.placeholder.com/150/be123c/ffffff?text=User4",
];

// РАБОТЫ
const JOBS_DATA = {
    taxi: {
        id: "taxi", req_user_lvl: 1, title: "Такси", icon: "🚕", color: "yellow",
        desc: "Городские перевозки",
        levels: {
            1: { name: "Бомбила", car: "Ibishu Pigeon", salary: 15, req_mins: 100, img: "https://via.placeholder.com/600x300?text=Taxi+Lvl1" },
            2: { name: "Комфорт", car: "Ibishu Pessima", salary: 30, req_mins: 300, img: "https://via.placeholder.com/600x300?text=Taxi+Lvl2" },
            3: { name: "Бизнес", car: "ETK 800", salary: 60, req_mins: 0, img: "https://via.placeholder.com/600x300?text=Taxi+Lvl3" }
        }
    },
    bus: {
        id: "bus", req_user_lvl: 2, title: "Автобусник", icon: "🚌", color: "blue",
        desc: "Строго по расписанию",
        levels: {
            1: { name: "Новичок", car: "Wentward DT40 Base", salary: 50, req_mins: 200, img: "https://via.placeholder.com/600x300?text=Bus+Lvl1" },
            2: { name: "Шофёр", car: "Wentward DT40 City", salary: 90, req_mins: 500, img: "https://via.placeholder.com/600x300?text=Bus+Lvl2" },
            3: { name: "Капитан", car: "Wentward Hero", salary: 150, req_mins: 0, img: "https://via.placeholder.com/600x300?text=Bus+Lvl3" }
        }
    },
    mech: {
        id: "mech", req_user_lvl: 2, title: "Механик", icon: "🔧", color: "gray",
        desc: "Ремонт и тюнинг",
        levels: {
            1: { name: "Подмастерье", car: "Gavril D-Series Service", salary: 60, req_mins: 250, img: "https://via.placeholder.com/600x300?text=Mech+Lvl1" },
            2: { name: "Мастер", car: "Gavril Roamer", salary: 110, req_mins: 600, img: "https://via.placeholder.com/600x300?text=Mech+Lvl2" },
            3: { name: "Инженер", car: "Тягач техпомощи", salary: 180, req_mins: 0, img: "https://via.placeholder.com/600x300?text=Mech+Lvl3" }
        }
    },
    police: {
        id: "police", req_user_lvl: 3, title: "Полиция", icon: "🚓", color: "indigo",
        desc: "Закон и порядок",
        levels: {
            1: { name: "Кадет", car: "Sunburst Police", salary: 100, req_mins: 400, img: "https://via.placeholder.com/600x300?text=Police+Lvl1" },
            2: { name: "Офицер", car: "Grand Marshal Police", salary: 200, req_mins: 800, img: "https://via.placeholder.com/600x300?text=Police+Lvl2" },
            3: { name: "Шериф", car: "Roamer Sheriff", salary: 350, req_mins: 0, img: "https://via.placeholder.com/600x300?text=Police+Lvl3" }
        }
    }
};

const CARS_DATA = [
    { id: "c1", name: "Ibishu Pigeon", type: "van", price: 5000, img: "https://via.placeholder.com/300x200?text=Pigeon" },
    { id: "c2", name: "Ibishu Covet", type: "sedan", price: 12000, img: "https://via.placeholder.com/300x200?text=Covet" },
    { id: "c3", name: "Gavril D-Series", type: "suv", price: 25000, img: "https://via.placeholder.com/300x200?text=D-Series" },
    { id: "c4", name: "Civetta Scintilla", type: "hyper", price: 250000, img: "https://via.placeholder.com/300x200?text=Scintilla" },
];

const BUSINESS_DATA = [
    { id: "b1", name: "Бургерная", price: 50000, income: 500, desc: "Ларёк на пляже", img: "https://via.placeholder.com/300x200?text=Burgers" },
    { id: "b2", name: "Заправка", price: 200000, income: 2500, desc: "В центре города", img: "https://via.placeholder.com/300x200?text=Gas+Station" },
];

const FORBES_DATA = [
    { id: 1, name: "Admin_God", balance: 999999999, level: 100, car: "c4", job: "police" },
    { id: 2, name: "DriftKing2000", balance: 5400000, level: 45, car: "c3", job: "taxi" },
    { id: 3, name: "Belasco_Boss", balance: 1200000, level: 23, car: "c3", job: "bus" },
    { id: 4, name: "SpeedRunner", balance: 85000, level: 12, car: "c2", job: "mech" },
];

const CASES_DATA = [
    {
        id: "case_start", name: "Кейс Новичка", price: 2000, img: "https://via.placeholder.com/300x200?text=Starter+Case",
        items: [
            { id: "m1", type: "money", value: 500, name: "$500", rarity: "common", img: "https://via.placeholder.com/100?text=$500" },
            { id: "m2", type: "money", value: 3000, name: "$3,000", rarity: "rare", img: "https://via.placeholder.com/100?text=$3K" },
            { id: "x1", type: "xp", value: 100, name: "100 XP", rarity: "common", img: "https://via.placeholder.com/100?text=100XP" },
            { id: "c1", type: "car", value: "c1", name: "Ibishu Pigeon", rarity: "legendary", img: "https://via.placeholder.com/100?text=Pigeon" },
        ]
    },
    {
        id: "case_street", name: "Форсаж", price: 15000, img: "https://via.placeholder.com/300x200?text=Street+Case",
        items: [
            { id: "m3", type: "money", value: 5000, name: "$5,000", rarity: "common", img: "https://via.placeholder.com/100?text=$5K" },
            { id: "c2", type: "car", value: "c2", name: "Ibishu Covet", rarity: "epic", img: "https://via.placeholder.com/100?text=Covet" },
            { id: "c3", type: "car", value: "c3", name: "Gavril D-Series", rarity: "legendary", img: "https://via.placeholder.com/100?text=D-Series" },
        ]
    },
    {
        id: "case_rich", name: "Олигарх", price: 100000, img: "https://via.placeholder.com/300x200?text=Rich+Case",
        items: [
            { id: "m5", type: "money", value: 50000, name: "$50,000", rarity: "common", img: "https://via.placeholder.com/100?text=$50K" },
            { id: "x2", type: "xp", value: 1000, name: "1000 XP", rarity: "rare", img: "https://via.placeholder.com/100?text=1K+XP" },
            { id: "c4", type: "car", value: "c4", name: "Civetta Scintilla", rarity: "legendary", img: "https://via.placeholder.com/100?text=Scintilla" },
        ]
    }
];

const RARITY_COLORS = { common: "gray", rare: "blue", epic: "purple", legendary: "yellow" };
const RARITY_CHANCES = { common: 50, rare: 30, epic: 15, legendary: 5 };

// --- UTILS ---

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false, size = 'md' }) => {
    const baseStyle = "rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg";
    const sizes = { sm: "py-2 px-3 text-xs", md: "py-3 px-4 text-sm", lg: "py-4 px-6 text-base" };
    const variants = {
        primary: "bg-blue-600 text-white shadow-blue-900/50 hover:bg-blue-500",
        secondary: "bg-gray-700 text-white hover:bg-gray-600",
        danger: "bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30",
        success: "bg-green-600 text-white shadow-green-900/50 hover:bg-green-500",
        outline: "border border-gray-600 text-gray-300 hover:bg-gray-800",
        glass: "bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20"
    };
    return <button onClick={onClick} disabled={disabled} className={`${baseStyle} ${sizes[size]} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>{children}</button>;
};

const Card = ({ children, className = '', onClick }) => (
    <div onClick={onClick} className={`bg-gray-800/80 backdrop-blur-sm rounded-2xl p-4 border border-white/5 shadow-xl ${onClick ? 'cursor-pointer active:scale-98 transition-transform' : ''} ${className}`}>{children}</div>
);

const Badge = ({ children, color = 'blue' }) => {
    const colors = {
        blue: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        yellow: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
        purple: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
        green: 'bg-green-500/20 text-green-300 border-green-500/30',
        red: 'bg-red-500/20 text-red-300 border-red-500/30',
        gray: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
        indigo: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    };
    return <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${colors[color] || colors.blue}`}>{children}</span>;
};

// --- APP ---

export default function App() {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedJobId, setSelectedJobId] = useState(null);
    const [selectedCaseId, setSelectedCaseId] = useState(null);
    const [activeGame, setActiveGame] = useState(null);

    // States from previous versions
    const [carFilter, setCarFilter] = useState('all');
    const [discounts, setDiscounts] = useState({});
    const [editingName, setEditingName] = useState(false);
    const [newName, setNewName] = useState("");
    const [showAvatarSelector, setShowAvatarSelector] = useState(false);
    const [viewedProfile, setViewedProfile] = useState(null);

    const [user, setUser] = useState({
        name: "Alex_Drifter",
        avatar: AVATARS[0],
        balance: 5000,
        xp: 0,
        level: 1,
        car: null,
        business: null,
        loan: 0,
        jobProgress: {}
    });

    const [working, setWorking] = useState(false);
    const [notification, setNotification] = useState(null);

    // Init discounts
    useEffect(() => {
        const newDiscounts = {};
        const shuffled = [...CARS_DATA].sort(() => 0.5 - Math.random());
        shuffled.slice(0, 3).forEach(car => { newDiscounts[car.id] = Math.floor(Math.random() * 21) + 5; });
        setDiscounts(newDiscounts);
    }, []);

    // Level Up Logic
    useEffect(() => {
        let newLevel = 1;
        if (user.xp >= 1000) newLevel = 3;
        else if (user.xp >= 300) newLevel = 2;

        if (newLevel > user.level) {
            setUser(prev => ({ ...prev, level: newLevel }));
            showNotify(`Уровень повышен до ${newLevel}! Открыты новые работы.`, 'success');
        }
    }, [user.xp]);

    const showNotify = (text, type = 'success') => {
        setNotification({ text, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleWorkSession = (jobId) => {
        setWorking(true);
        setTimeout(() => {
            setUser(prev => {
                const currentProgress = prev.jobProgress[jobId] || { level: 1, mins: 0 };
                const jobConfig = JOBS_DATA[jobId];
                const jobLvlData = jobConfig.levels[currentProgress.level];

                const minutesWorked = 30;
                const earnings = jobLvlData.salary * minutesWorked;
                let newMins = currentProgress.mins + minutesWorked;
                let newLevel = currentProgress.level;

                if (jobLvlData.req_mins > 0 && newMins >= jobLvlData.req_mins) {
                    newLevel += 1; newMins = 0;
                    showNotify(`🎉 Повышение! Теперь вы ${jobConfig.levels[newLevel].name}`, 'success');
                } else {
                    showNotify(`+$${earnings} | +15 XP`, 'success');
                }

                return {
                    ...prev, balance: prev.balance + earnings, xp: prev.xp + 15,
                    jobProgress: { ...prev.jobProgress, [jobId]: { level: newLevel, mins: newMins } }
                };
            });
            setWorking(false);
        }, 2000);
    };

    const saveName = () => {
        if (newName.trim().length > 0) {
            setUser(prev => ({ ...prev, name: newName }));
            setEditingName(false);
        }
    };

    // --- RENDERS ---

    const renderHome = () => (
        <div className="space-y-6 animate-fade-in pb-24">
            <div className="relative h-56 rounded-b-[2rem] overflow-hidden shadow-2xl group border-b border-white/5">
                <img src="https://via.placeholder.com/600x300?text=BeamNG+RP+Majestic" className="w-full h-full object-cover" alt="Banner" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent flex items-end p-6">
                    <div><Badge color="yellow">Majestic Update</Badge><h1 className="text-4xl font-black text-white mt-2">BeamNG RP</h1><p className="text-gray-300">Построй свою империю</p></div>
                </div>
            </div>
            <div className="px-4 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => setActiveTab('jobs')} className="bg-blue-900/40 p-4 rounded-2xl border border-blue-500/30 flex flex-col items-center gap-2"><Briefcase className="text-blue-400" /><span className="text-white font-bold">Работы</span></button>
                    <button onClick={() => setActiveTab('dealer')} className="bg-purple-900/40 p-4 rounded-2xl border border-purple-500/30 flex flex-col items-center gap-2"><Car className="text-purple-400" /><span className="text-white font-bold">Автосалон</span></button>
                </div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2 mt-6">
                    <Zap className="text-yellow-400" size={18} fill="currentColor" /> Актуальное
                </h2>
                <div className="space-y-3">
                    {CARS_DATA.filter(c => discounts[c.id]).map(car => (
                        <div key={car.id} className="bg-gray-800/60 backdrop-blur border border-white/5 p-3 rounded-xl flex items-center gap-4">
                            <img src={car.img} className="w-16 h-10 rounded object-cover bg-gray-700" alt="car" />
                            <div className="flex-1">
                                <div className="font-bold text-white text-sm">{car.name}</div>
                                <div className="text-xs text-gray-400 line-through">${car.price.toLocaleString()}</div>
                            </div>
                            <div className="bg-red-500/20 text-red-400 px-2 py-1 rounded font-bold text-sm border border-red-500/30">-{discounts[car.id]}%</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderJobsList = () => {
        const lvl1Jobs = Object.values(JOBS_DATA).filter(j => j.req_user_lvl === 1);
        const lvl2Jobs = Object.values(JOBS_DATA).filter(j => j.req_user_lvl === 2);
        const lvl3Jobs = Object.values(JOBS_DATA).filter(j => j.req_user_lvl === 3);

        const JobCard = ({ job }) => {
            const locked = user.level < job.req_user_lvl;
            const progress = user.jobProgress[job.id] || { level: 1 };
            const levelName = job.levels[progress.level].name;
            return (
                <button onClick={() => !locked && setSelectedJobId(job.id)} className={`w-full p-4 rounded-2xl border transition-all text-left relative overflow-hidden group mb-3 ${locked ? 'bg-gray-800/40 border-gray-700 opacity-60 cursor-not-allowed' : 'bg-gray-800 border-gray-700 hover:border-blue-500/50 shadow-lg'}`}>
                    <div className="flex items-center gap-4 relative z-10">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${locked ? 'bg-gray-700 text-gray-500' : 'bg-gray-700/50 group-hover:scale-110 transition-transform'}`}>{locked ? <Lock size={20} /> : job.icon}</div>
                        <div className="flex-1">
                            <h3 className="text-base font-bold text-white">{job.title}</h3>
                            <p className="text-xs text-gray-400">{job.desc}</p>
                            {!locked && (<div className="mt-1.5 flex items-center gap-2"><span className={`text-[10px] font-bold px-1.5 py-0.5 rounded bg-${job.color}-500/10 text-${job.color}-300 border border-${job.color}-500/20`}>Ранг {progress.level}: {levelName}</span></div>)}
                        </div>
                        {!locked && <ChevronRight className="text-gray-600 group-hover:text-white transition-colors" />}
                    </div>
                </button>
            )
        };

        return (
            <div className="p-4 space-y-6 pb-24 animate-fade-in">
                <div className="flex items-center justify-between"><h2 className="text-2xl font-bold text-white">Карьера</h2><Badge color="blue">Уровень {user.level}</Badge></div>
                <div><h3 className="text-gray-500 text-xs font-bold uppercase mb-3 flex items-center gap-2"><Star size={12} /> Начальный уровень (Lvl 1)</h3>{lvl1Jobs.map(job => <JobCard key={job.id} job={job} />)}</div>
                <div><h3 className="text-gray-500 text-xs font-bold uppercase mb-3 flex items-center gap-2"><Star size={12} /> Специалист (Lvl 2)</h3>{lvl2Jobs.map(job => <JobCard key={job.id} job={job} />)}</div>
                <div><h3 className="text-gray-500 text-xs font-bold uppercase mb-3 flex items-center gap-2"><Shield size={12} /> Гос. Служба (Lvl 3)</h3>{lvl3Jobs.map(job => <JobCard key={job.id} job={job} />)}</div>
            </div>
        );
    };

    const renderJobDetail = () => {
        const job = JOBS_DATA[selectedJobId];
        const userProgress = user.jobProgress[selectedJobId] || { level: 1, mins: 0 };
        const currentLvlData = job.levels[userProgress.level];
        const currentMins = userProgress.mins;
        const goalMins = currentLvlData.req_mins;
        const isMaxLevel = goalMins === 0;
        const percent = isMaxLevel ? 100 : Math.min(100, (currentMins / goalMins) * 100);

        return (
            <div className="min-h-screen bg-gray-900 pb-24 animate-slide-in">
                <div className="relative h-72">
                    <img src={currentLvlData.img} className="w-full h-full object-cover" alt="Job Car" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
                    <button onClick={() => setSelectedJobId(null)} className="absolute top-4 left-4 bg-black/40 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/60 transition-colors z-20"><ArrowLeft size={24} /></button>
                    <div className="absolute bottom-0 left-0 p-6 w-full">
                        <div className="flex items-center gap-2 mb-2"><Badge color={job.color}>{job.title}</Badge><span className="text-gray-300 text-xs font-mono bg-black/30 px-2 py-1 rounded">Ранг {userProgress.level}</span></div>
                        <h2 className="text-3xl font-bold text-white mb-1">{currentLvlData.name}</h2>
                        <p className="text-gray-300 text-sm">Служебный авто: {currentLvlData.car}</p>
                    </div>
                </div>
                <div className="p-5 space-y-6 -mt-6 relative z-10 bg-gray-900 rounded-t-[2rem] border-t border-white/5">
                    <div className="grid grid-cols-2 gap-4">
                        <Card className="flex flex-col items-center justify-center py-6 bg-gray-800/50"><Clock className="text-blue-400 mb-2" size={24} /><div className="text-gray-500 text-xs uppercase font-bold">Опыт</div><div className="text-white font-bold">{isMaxLevel ? "MAX" : `${currentMins}/${goalMins} мин`}</div></Card>
                        <Card className="flex flex-col items-center justify-center py-6 bg-gray-800/50"><Wallet className="text-green-400 mb-2" size={24} /><div className="text-gray-500 text-xs uppercase font-bold">Зарплата</div><div className="text-green-400 font-bold">${currentLvlData.salary} / смена</div></Card>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-gray-500 uppercase"><span>Прогресс до повышения</span><span>{Math.floor(percent)}%</span></div>
                        <div className="h-3 bg-gray-800 rounded-full overflow-hidden border border-gray-700/50"><div className={`h-full bg-${job.color}-500 transition-all duration-700`} style={{ width: `${percent}%` }} /></div>
                    </div>
                    <Button size="lg" onClick={() => handleWorkSession(job.id)} disabled={working} className={working ? "animate-pulse" : "w-full"}>{working ? "⏳ Выполнение заказа..." : "🚀 Выйти на смену (+30 мин)"}</Button>
                </div>
            </div>
        );
    };

    const renderDealer = () => {
        const categories = [{ id: 'all', label: 'Все' }, { id: 'sedan', label: 'Седаны' }, { id: 'suv', label: 'Внедорожники' }, { id: 'hyper', label: 'Гиперкары' }, { id: 'van', label: 'Фургоны' }];
        const filteredCars = carFilter === 'all' ? CARS_DATA : CARS_DATA.filter(c => c.type === carFilter);
        return (
            <div className="p-4 space-y-4 pb-24 animate-fade-in">
                <h2 className="text-2xl font-bold text-white">Автосалон</h2>
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">{categories.map(cat => (<button key={cat.id} onClick={() => setCarFilter(cat.id)} className={`px-4 py-2 rounded-full text-xs font-bold uppercase transition-all whitespace-nowrap ${carFilter === cat.id ? 'bg-white text-black' : 'bg-gray-800 text-gray-400 border border-gray-700'}`}>{cat.label}</button>))}</div>
                <div className="grid grid-cols-1 gap-4">{filteredCars.map(car => {
                    const discount = discounts[car.id] || 0; const finalPrice = Math.floor(car.price * (1 - discount / 100));
                    return (<div key={car.id} className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 shadow-xl group"><div className="h-40 bg-gray-700 relative overflow-hidden"><img src={car.img} alt={car.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />{discount > 0 && <div className="absolute top-2 left-2 bg-red-600 px-2 py-1 rounded text-xs font-bold text-white">-{discount}%</div>}<div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-[10px] font-bold text-white uppercase border border-white/10">{car.type}</div></div><div className="p-4"><div className="flex justify-between items-center mb-3"><h3 className="text-lg font-bold text-white">{car.name}</h3><div className="text-right">{discount > 0 && <div className="text-xs text-gray-500 line-through">${car.price.toLocaleString()}</div>}<div className="text-green-400 font-bold bg-green-500/10 px-2 py-1 rounded-md">${finalPrice.toLocaleString()}</div></div></div>{user.car === car.id ? (<Button variant="outline" disabled className="bg-green-500/10 border-green-500/50 text-green-400 py-2 text-sm"><CheckCircle2 size={16} /> В гараже</Button>) : (<Button className="py-2 text-sm" onClick={() => { if (user.balance >= finalPrice) { setUser(prev => ({ ...prev, balance: prev.balance - finalPrice, car: car.id })); showNotify(`Куплено: ${car.name}`); } else { showNotify('Недостаточно средств', 'danger'); } }}>Купить</Button>)}</div></div>)
                })}</div>
            </div>
        );
    };

    const renderProfile = () => {
        const activeJobId = Object.keys(user.jobProgress).reduce((a, b) => user.jobProgress[a].level > user.jobProgress[b].level ? a : b, null) || (Object.keys(user.jobProgress).length > 0 ? Object.keys(user.jobProgress)[0] : null);
        const jobName = activeJobId ? JOBS_DATA[activeJobId].title : "Безработный";
        const carName = user.car ? CARS_DATA.find(c => c.id === user.car)?.name : "Нет машины";
        let xpStart = 0, xpEnd = 300;
        if (user.level === 2) { xpStart = 300; xpEnd = 1000; } else if (user.level >= 3) { xpStart = 1000; xpEnd = 3000; }
        const xpCurrent = user.xp - xpStart; const xpNeeded = xpEnd - xpStart;
        const xpPercent = Math.min(100, Math.max(0, (xpCurrent / xpNeeded) * 100));

        return (
            <div className="p-4 space-y-6 pb-24 animate-fade-in">
                <div className="flex flex-col items-center pt-4">
                    <div className="relative group">
                        <img src={user.avatar} className="w-28 h-28 rounded-full border-4 border-gray-800 shadow-2xl object-cover" alt="Avatar" />
                        <button onClick={() => setShowAvatarSelector(!showAvatarSelector)} className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full border-4 border-gray-900 hover:bg-blue-500 transition-colors"><Camera size={16} /></button>
                    </div>
                    {showAvatarSelector && (<div className="flex gap-2 mt-4 bg-gray-800 p-2 rounded-xl border border-gray-700 animate-slide-in">{AVATARS.map((url, i) => (<button key={i} onClick={() => { setUser(p => ({ ...p, avatar: url })); setShowAvatarSelector(false) }} className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent hover:border-blue-500"><img src={url} className="w-full h-full object-cover" /></button>))}</div>)}
                    <div className="mt-4 flex items-center gap-2">
                        {editingName ? (<div className="flex gap-2"><input autoFocus type="text" className="bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white outline-none" placeholder={user.name} onChange={(e) => setNewName(e.target.value)} /><button onClick={saveName} className="bg-green-600 px-3 rounded text-white"><CheckCircle2 size={16} /></button></div>) : (<><h2 className="text-2xl font-bold text-white">{user.name}</h2><button onClick={() => { setEditingName(true); setNewName(user.name) }} className="text-gray-500 hover:text-white"><Edit2 size={16} /></button></>)}
                    </div>
                    <div className="text-green-400 font-mono font-bold text-xl mt-1">${user.balance.toLocaleString()}</div>
                </div>
                <div className="bg-gray-800 rounded-2xl p-5 border border-white/5 shadow-lg relative overflow-hidden">
                    <div className="flex justify-between items-end mb-2 relative z-10"><div className="text-white font-bold text-lg">Уровень {user.level}</div><div className="text-blue-400 font-mono text-sm">{user.xp} / {xpEnd} XP</div></div>
                    <div className="h-3 bg-gray-900 rounded-full overflow-hidden border border-white/10 relative z-10"><div className="h-full bg-gradient-to-r from-blue-600 to-purple-500" style={{ width: `${xpPercent}%` }} /></div>
                    <div className="mt-2 text-xs text-gray-500 text-center relative z-10">До следующего уровня: {xpEnd - user.xp} XP</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800/50 p-4 rounded-2xl border border-white/5 flex flex-col items-start gap-2"><div className="bg-yellow-500/10 p-2 rounded-lg text-yellow-400"><Briefcase size={20} /></div><div><div className="text-gray-500 text-xs">Работа</div><div className="text-white font-bold text-sm truncate w-32">{jobName}</div></div></div>
                    <div className="bg-gray-800/50 p-4 rounded-2xl border border-white/5 flex flex-col items-start gap-2"><div className="bg-purple-500/10 p-2 rounded-lg text-purple-400"><Car size={20} /></div><div><div className="text-gray-500 text-xs">Автомобиль</div><div className="text-white font-bold text-sm truncate w-32">{carName}</div></div></div>
                </div>
                {user.car && (<div className="relative h-40 rounded-2xl overflow-hidden border border-white/10 shadow-lg group"><img src={CARS_DATA.find(c => c.id === user.car)?.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="My Car" /><div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent flex items-end p-4"><div className="flex items-center gap-2"><Car className="text-white" size={16} /><span className="text-white font-bold">Личный транспорт</span></div></div></div>)}
            </div>
        );
    };

    const renderMoreMenu = () => {
        if (viewedProfile) {
            return (
                <div className="p-4 space-y-6 pb-24 animate-slide-in">
                    <button onClick={() => setViewedProfile(null)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-4"><ArrowLeft size={18} /> Назад к Forbes</button>
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-2xl bg-gray-700 flex items-center justify-center text-3xl text-white font-bold">{viewedProfile.name[0]}</div>
                        <div><h2 className="text-2xl font-bold text-white">{viewedProfile.name}</h2><Badge color="yellow">Forbes #{viewedProfile.id}</Badge></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <Card><div className="text-xs text-gray-500">Баланс</div><div className="text-xl text-green-400 font-bold">${viewedProfile.balance.toLocaleString()}</div></Card>
                        <Card><div className="text-xs text-gray-500">Уровень</div><div className="text-xl text-white font-bold">{viewedProfile.level}</div></Card>
                    </div>
                    <Card><div className="text-xs text-gray-500 mb-1">Автомобиль</div><div className="text-white font-bold">{CARS_DATA.find(c => c.id === viewedProfile.car)?.name || "Пешком"}</div></Card>
                </div>
            )
        }

        if (activeTab === 'more') return (
            <div className="p-4 space-y-4 pb-24 animate-fade-in">
                <h2 className="text-2xl font-bold text-white">Меню</h2>
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => setActiveTab('cases')} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 flex flex-col items-center gap-3 hover:bg-gray-700 col-span-2 group relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <Gift size={32} className="text-yellow-400 relative z-10" /><span className="font-bold text-white relative z-10">Кейсы</span>
                    </button>
                    <button onClick={() => setActiveTab('casino')} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 flex flex-col items-center gap-3 hover:bg-gray-700 col-span-2 group relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <Dices size={32} className="text-red-400 relative z-10" /><span className="font-bold text-white relative z-10">Казино</span>
                    </button>
                    <button onClick={() => setActiveTab('forbes')} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 flex flex-col items-center gap-3"><Trophy size={32} className="text-blue-400" /><span className="font-bold text-white">Forbes</span></button>
                    <button onClick={() => setActiveTab('business')} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 flex flex-col items-center gap-3"><TrendingUp size={32} className="text-purple-400" /><span className="font-bold text-white">Бизнес</span></button>
                    <button onClick={() => setActiveTab('bank')} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 flex flex-col items-center gap-3"><Landmark size={32} className="text-green-400" /><span className="font-bold text-white">Банк</span></button>
                </div>
            </div>
        );
        if (activeTab === 'cases') return <CasesList goBack={() => setActiveTab('more')} selectCase={setSelectedCaseId} />;
        if (activeTab === 'casino') return <CasinoMenu goBack={() => setActiveTab('more')} setGame={setActiveGame} />;

        // Forbes List
        if (activeTab === 'forbes') return (
            <div className="p-4 space-y-4 pb-24 animate-fade-in">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => setActiveTab('more')} className="bg-gray-800 p-2 rounded-full"><ArrowLeft size={20} /></button>
                    <h2 className="text-2xl font-bold text-white">Список Forbes</h2>
                </div>
                <div className="space-y-3">
                    {FORBES_DATA.map((p, idx) => (
                        <div key={p.id} onClick={() => setViewedProfile(p)} className="bg-gray-800 p-4 rounded-xl flex items-center gap-4 border border-gray-700 hover:border-yellow-500 cursor-pointer transition-colors">
                            <div className={`w-8 h-8 flex items-center justify-center font-bold rounded-full ${idx === 0 ? 'bg-yellow-500 text-black' : 'bg-gray-700 text-white'}`}>
                                {idx + 1}
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-white">{p.name}</div>
                                <div className="text-xs text-green-400">${p.balance.toLocaleString()}</div>
                            </div>
                            <ChevronRight size={18} className="text-gray-500" />
                        </div>
                    ))}
                </div>
            </div>
        );

        // Business List
        if (activeTab === 'business') return (
            <div className="p-4 space-y-4 pb-24 animate-fade-in">
                <div className="flex items-center gap-3 mb-2"><button onClick={() => setActiveTab('more')} className="bg-gray-800 p-2 rounded-full"><ArrowLeft size={20} /></button><h2 className="text-2xl font-bold text-white">Бизнесы</h2></div>
                <div className="space-y-4">{BUSINESS_DATA.map(biz => (<Card key={biz.id} className="overflow-hidden p-0 group"><div className="flex h-32 relative"><img src={biz.img} className="w-1/3 object-cover" alt={biz.name} /><div className="p-4 flex-1 flex flex-col justify-between z-10"><div><h3 className="font-bold text-white text-lg">{biz.name}</h3><p className="text-xs text-gray-400">{biz.desc}</p></div><div className="flex justify-between items-end"><div><p className="text-[10px] uppercase text-gray-500 font-bold">Доход</p><p className="text-green-400 font-bold text-sm">+${biz.income}/день</p></div><div className="text-right"><p className="text-[10px] uppercase text-gray-500 font-bold">Цена</p><p className="text-white font-bold">${biz.price.toLocaleString()}</p></div></div></div></div><div className="p-3 bg-gray-700/30 border-t border-gray-700">{user.business === biz.id ? (<Button variant="success" className="py-2 text-sm" disabled><CheckCircle2 size={16} /> Владелец</Button>) : (<Button onClick={() => { if (user.balance >= biz.price) { setUser(prev => ({ ...prev, balance: prev.balance - biz.price, business: biz.id })); showNotify(`Вы купили ${biz.name}!`); } else { showNotify("Не хватает денег", "danger"); } }} className="py-2 text-sm">Купить</Button>)}</div></Card>))}</div>
            </div>
        );

        // Bank
        if (activeTab === 'bank') return (
            <div className="p-4 space-y-4 pb-24 animate-fade-in">
                <div className="flex items-center gap-3 mb-2"><button onClick={() => setActiveTab('more')} className="bg-gray-800 p-2 rounded-full"><ArrowLeft size={20} /></button><h2 className="text-2xl font-bold text-white">Банк</h2></div>
                <Card className="bg-gradient-to-r from-gray-900 to-gray-800 border-gray-600 relative overflow-hidden"><div className="absolute top-0 right-0 p-4 opacity-10"><Landmark size={120} /></div><div className="flex justify-between items-center mb-6 relative z-10"><span className="text-gray-400 font-mono tracking-widest">BEAM CARD</span></div><div className="text-2xl text-white font-mono mb-6 tracking-widest relative z-10">**** **** **** 4291</div><div className="flex justify-between text-white font-bold relative z-10"><div>{user.name}</div><div>${user.balance.toLocaleString()}</div></div></Card>
                <Card><h3 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase"><CreditCard size={16} /> Услуги</h3>{user.loan > 0 ? (<div><div className="text-gray-400 text-sm mb-2">Кредит: <span className="text-red-400">${user.loan}</span></div><Button variant="danger" onClick={() => { if (user.balance >= user.loan) { setUser(prev => ({ ...prev, balance: prev.balance - prev.loan, loan: 0 })); showNotify("Кредит погашен!"); } else { showNotify("Не хватает денег", "danger"); } }}>Погасить долг</Button></div>) : (<Button variant="outline" onClick={() => { const amount = 5000; setUser(prev => ({ ...prev, balance: prev.balance + amount, loan: amount })); showNotify("Взят кредит $5000"); }}>Взять кредит $5000</Button>)}</Card>
            </div>
        );

        return <div className="p-4"><Button onClick={() => setActiveTab('more')}>Назад</Button></div>;
    };

    return (
        <div className="bg-gray-900 min-h-screen text-gray-100 font-sans selection:bg-blue-500 selection:text-white">
            <div className="max-w-md mx-auto min-h-screen bg-gray-900 shadow-2xl relative overflow-hidden">
                <div className="sticky top-0 z-30 bg-gray-900/95 backdrop-blur-xl px-4 py-3 border-b border-white/5 flex justify-between items-center text-xs font-medium text-gray-300">
                    <span className="flex items-center gap-1.5"><Wallet size={14} className="text-green-500" /> ${user.balance.toLocaleString()}</span>
                    <span className="flex items-center gap-1.5"><Activity size={14} className="text-blue-500" /> Lvl {user.level}</span>
                </div>

                {activeTab === 'home' && renderHome()}
                {activeTab === 'dealer' && renderDealer()}
                {activeTab === 'jobs' && (selectedJobId ? renderJobDetail() : renderJobsList())}
                {activeTab === 'profile' && renderProfile()}
                {['more', 'cases', 'casino', 'forbes', 'business', 'bank'].includes(activeTab) && renderMoreMenu()}

                {selectedCaseId && <CaseOpening caseId={selectedCaseId} close={() => setSelectedCaseId(null)} user={user} setUser={setUser} showNotify={showNotify} />}
                {activeGame === 'roulette' && <RouletteGame close={() => setActiveGame(null)} user={user} setUser={setUser} showNotify={showNotify} />}
                {activeGame === 'crash' && <CrashGame close={() => setActiveGame(null)} user={user} setUser={setUser} showNotify={showNotify} />}

                {notification && (
                    <div className={`fixed top-14 left-1/2 -translate-x-1/2 px-4 py-3 rounded-2xl shadow-2xl z-50 flex items-center gap-3 text-sm font-bold animate-bounce-in border border-white/10 backdrop-blur-md ${notification.type === 'danger' ? 'bg-red-500/90 text-white' : 'bg-green-500/90 text-white'}`}>
                        {notification.type === 'danger' ? <XCircle size={18} /> : <CheckCircle2 size={18} />} {notification.text}
                    </div>
                )}

                <div className="fixed bottom-0 left-0 right-0 bg-gray-900/90 backdrop-blur-xl border-t border-white/5 pb-safe pt-2 px-2 z-40">
                    <div className="max-w-md mx-auto flex justify-around items-center h-16">
                        <NavButton icon={<Home size={22} />} label="Главная" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
                        <NavButton icon={<Briefcase size={22} />} label="Карьера" active={activeTab === 'jobs'} onClick={() => setActiveTab('jobs')} />
                        <button onClick={() => setActiveTab('dealer')} className="w-14 h-14 -mt-8 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-lg shadow-blue-900/40 bg-blue-600 text-white"><Car size={24} /></button>
                        <NavButton icon={<User size={22} />} label="Профиль" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
                        <NavButton icon={<MoreHorizontal size={22} />} label="Ещё" active={['more', 'cases', 'casino', 'forbes', 'business', 'bank'].includes(activeTab)} onClick={() => setActiveTab('more')} />
                    </div>
                </div>
            </div>
            <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
        </div>
    );
}

const NavButton = ({ icon, label, active, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-14 h-full transition-all duration-300 ${active ? 'text-blue-500 scale-105' : 'text-gray-600 hover:text-gray-400'}`}>
        {icon}<span className="text-[10px] mt-1 font-medium">{label}</span>
    </button>
);

const CasesList = ({ goBack, selectCase }) => (
    <div className="p-4 space-y-4 pb-24 animate-fade-in">
        <div className="flex items-center gap-3 mb-2"><button onClick={goBack} className="bg-gray-800 p-2 rounded-full"><ArrowLeft size={20} /></button><h2 className="text-2xl font-bold text-white">Магазин Кейсов</h2></div>
        <div className="grid gap-4">
            {CASES_DATA.map(box => (
                <div key={box.id} onClick={() => selectCase(box.id)} className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 shadow-lg cursor-pointer hover:border-yellow-500 transition-all group relative">
                    <div className="h-32 bg-gray-700 relative"><img src={box.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /><div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div><div className="absolute bottom-3 left-3"><div className="font-bold text-white text-xl">{box.name}</div></div></div>
                    <div className="p-3 flex justify-between items-center bg-gray-800"><div className="text-gray-400 text-sm">{box.items.length} предметов</div><div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-lg font-bold">${box.price.toLocaleString()}</div></div>
                </div>
            ))}
        </div>
    </div>
);

const CaseOpening = ({ caseId, close, user, setUser, showNotify }) => {
    const box = CASES_DATA.find(c => c.id === caseId);
    const [status, setStatus] = useState('idle');
    const [offset, setOffset] = useState(0);
    const [wonItem, setWonItem] = useState(null);
    const WIN_INDEX = 35;
    const [tapeItems, setTapeItems] = useState([]);

    useEffect(() => {
        const items = [];
        for (let i = 0; i < 50; i++) {
            const rand = Math.random() * 100;
            let acc = 0; let selected = box.items[0];
            const sorted = [...box.items].sort((a, b) => RARITY_CHANCES[a.rarity] - RARITY_CHANCES[b.rarity]);
            for (let it of sorted) { if (rand <= (acc + RARITY_CHANCES[it.rarity])) { selected = it; break; } acc += RARITY_CHANCES[it.rarity]; }
            items.push(selected);
        }
        setTapeItems(items);
    }, [caseId]);

    const spin = () => {
        if (user.balance < box.price) { showNotify("Не хватает денег", "danger"); return; }
        setUser(p => ({ ...p, balance: p.balance - box.price }));
        setStatus('spinning');
        const targetOffset = (WIN_INDEX * 112) - (window.innerWidth / 2) + 50 + (Math.random() * 60 + 20);
        setOffset(targetOffset);
        setTimeout(() => { setWonItem(tapeItems[WIN_INDEX]); setStatus('won'); }, 5500);
    };

    const handleAction = (action) => {
        if (action === 'sell') {
            const carPrice = CARS_DATA.find(c => c.id === wonItem.value)?.price || 10000;
            const sellPrice = Math.floor(carPrice * 0.8);
            setUser(p => ({ ...p, balance: p.balance + sellPrice }));
            showNotify(`Продано за $${sellPrice}`, 'success');
        } else {
            if (wonItem.type === 'money') setUser(p => ({ ...p, balance: p.balance + wonItem.value }));
            else if (wonItem.type === 'xp') setUser(p => ({ ...p, xp: p.xp + wonItem.value }));
            else if (wonItem.type === 'car') {
                if (user.car === wonItem.value) {
                    const carPrice = CARS_DATA.find(c => c.id === wonItem.value).price;
                    setUser(p => ({ ...p, balance: p.balance + (carPrice / 2) }));
                    showNotify("Авто уже есть. Компенсация 50%");
                } else {
                    setUser(p => ({ ...p, car: wonItem.value }));
                    showNotify("Машина в гараже!", 'success');
                }
            }
        }
        close();
    };

    return (
        <div className="fixed inset-0 z-50 bg-gray-900 flex flex-col animate-fade-in">
            <div className="p-4 flex items-center justify-between bg-gray-800 border-b border-gray-700"><button onClick={close} disabled={status === 'spinning'} className="p-2 rounded-full bg-gray-700"><ArrowLeft /></button><div className="font-bold text-white">{box.name}</div><div className="text-green-400 font-bold">${user.balance.toLocaleString()}</div></div>
            <div className="flex-1 flex flex-col justify-center relative overflow-hidden bg-gray-900">
                <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-yellow-500 z-20 h-full opacity-50 shadow-[0_0_10px_yellow]"></div>
                <div className="relative h-40 w-full overflow-hidden">
                    <div className="flex items-center absolute top-0 h-full left-0 pl-[50vw]" style={{ transform: `translateX(-${offset}px)`, transition: status === 'spinning' ? 'transform 5s cubic-bezier(0.1, 0, 0.2, 1)' : 'none', gap: '12px' }}>
                        {tapeItems.map((item, i) => (
                            <div key={i} className={`w-[100px] h-[120px] bg-gray-800 border-b-4 border-${RARITY_COLORS[item.rarity]}-500 shrink-0 rounded-lg flex flex-col items-center justify-center p-2 shadow-lg relative ${i === WIN_INDEX && status === 'won' ? 'ring-2 ring-yellow-400 scale-110 transition-transform' : ''}`}>
                                <img src={item.img} className="w-12 h-12 object-contain mb-2" /><div className="text-[10px] text-center text-gray-300 leading-tight">{item.name}</div>
                            </div>
                        ))}
                    </div>
                </div>
                {status === 'idle' && (<div className="mt-10 px-6"><Button size="lg" variant="success" className="w-full text-lg shadow-green-500/30" onClick={spin}>Крутить за ${box.price}</Button></div>)}
            </div>
            {status === 'won' && wonItem && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in p-6">
                    <div className="bg-gray-800 w-full rounded-2xl p-6 border border-yellow-500/30 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
                        <h2 className="text-2xl font-bold text-white mb-4">Твой улов!</h2>
                        <div className={`mx-auto w-32 h-32 bg-gray-700/50 rounded-full flex items-center justify-center mb-6 border-4 border-${RARITY_COLORS[wonItem.rarity]}-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]`}><img src={wonItem.img} className="w-20 h-20 object-contain" /></div>
                        <div className="text-xl font-bold text-white mb-1">{wonItem.name}</div>
                        <div className="space-y-3 mt-6"><Button onClick={() => handleAction('take')} variant="success" className="w-full">{wonItem.type === 'car' ? 'Забрать в гараж' : 'Забрать'}</Button>{wonItem.type === 'car' && (<Button onClick={() => handleAction('sell')} variant="danger" className="w-full">Продать за ${Math.floor((CARS_DATA.find(c => c.id === wonItem.value)?.price || 10000) * 0.8)}</Button>)}</div>
                    </div>
                </div>
            )}
        </div>
    );
};

const CasinoMenu = ({ goBack, setGame }) => (
    <div className="p-4 space-y-4 pb-24 animate-fade-in">
        <div className="flex items-center gap-3 mb-2"><button onClick={goBack} className="bg-gray-800 p-2 rounded-full"><ArrowLeft size={20} /></button><h2 className="text-2xl font-bold text-white">Казино</h2></div>
        <button onClick={() => setGame('roulette')} className="w-full bg-gradient-to-r from-green-900 to-gray-900 p-6 rounded-2xl border border-green-500/30 flex items-center gap-4 hover:scale-[1.02] transition-transform"><div className="bg-green-500 p-3 rounded-full text-black"><Disc size={32} /></div><div className="text-left"><div className="text-xl font-bold text-white">Рулетка</div><div className="text-gray-400 text-sm">x2 / x3 / x5 / x10</div></div></button>
        <button onClick={() => setGame('crash')} className="w-full bg-gradient-to-r from-red-900 to-gray-900 p-6 rounded-2xl border border-red-500/30 flex items-center gap-4 hover:scale-[1.02] transition-transform"><div className="bg-red-500 p-3 rounded-full text-black"><TrendingUp size={32} /></div><div className="text-left"><div className="text-xl font-bold text-white">Crash</div><div className="text-gray-400 text-sm">Успей забрать</div></div></button>
    </div>
);

// --- FIXED ROULETTE LOGIC ---

// Сектора колеса: порядок соответствует gradient.
// 20 секторов. Каждый занимает 18 градусов.
// Индекс 0 - Top (0 deg). Индекс 1 - 18 deg ...
const ROULETTE_SEGMENTS = [10, 2, 5, 2, 3, 2, 5, 2, 3, 2, 5, 2, 3, 2, 5, 2, 3, 2, 3, 2];
const SEGMENT_COLORS = { 2: '#f3f4f6', 3: '#ef4444', 5: '#22c55e', 10: '#eab308' };

const RouletteGame = ({ close, user, setUser, showNotify }) => {
    const [bet, setBet] = useState(100);
    const [spinning, setSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [history, setHistory] = useState([2, 5, 2, 3, 2, 2, 5, 10, 3, 2]);
    const [spinCount, setSpinCount] = useState(0); // Счетчик полных вращений для накопления

    const spin = (selectedMultiplier) => {
        if (user.balance < bet) { showNotify("Не хватает денег", "danger"); return; }
        setUser(p => ({ ...p, balance: p.balance - bet }));
        setSpinning(true);

        const rand = Math.random() * 100;
        let winMultiplier = 2;
        if (rand < 5) winMultiplier = 10;
        else if (rand < 20) winMultiplier = 5;
        else if (rand < 50) winMultiplier = 3;

        // 1. Находим все индексы выпавшего множителя
        const indices = ROULETTE_SEGMENTS.map((val, idx) => val === winMultiplier ? idx : -1).filter(idx => idx !== -1);
        // 2. Выбираем случайный конкретный сектор
        const winIndex = indices[Math.floor(Math.random() * indices.length)];

        // 3. Расчет угла (ТОЧНЫЙ)
        // Чтобы индекс N оказался наверху (на 0°), нужно повернуть колесо на -(N * 18 + 9) градусов.
        // +9 градусов, чтобы попасть в ЦЕНТР сектора (сектор шириной 18).
        // Мы всегда крутим ПРОТИВ часовой (уменьшаем угол).
        const singleSectorAngle = 360 / ROULETTE_SEGMENTS.length; // 18
        const targetAngleRelative = -(winIndex * singleSectorAngle + (singleSectorAngle / 2)); // Центр сектора

        // Добавляем рандомный разброс внутри сектора (+/- 7 градусов), чтобы не всегда ровно в центр
        const jitter = Math.random() * 14 - 7;

        // Считаем новый абсолютный угол
        const newSpinCount = spinCount + 5; // +5 полных оборотов
        setSpinCount(newSpinCount);

        // Финальный угол = -(обороты * 360) + (целевой угол сектора) + jitter
        // Важно: мы вычитаем обороты, чтобы крутилось влево (против часовой)
        const finalRotation = -(newSpinCount * 360) + targetAngleRelative + jitter;

        setRotation(finalRotation);

        setTimeout(() => {
            setSpinning(false);
            setHistory(prev => [winMultiplier, ...prev].slice(0, 10));
            if (selectedMultiplier === winMultiplier) {
                const win = bet * winMultiplier;
                setUser(p => ({ ...p, balance: p.balance + win }));
                showNotify(`ПОБЕДА! x${winMultiplier} (+$${win})`, 'success');
            } else {
                showNotify(`Выпало x${winMultiplier}`, 'danger');
            }
        }, 5000);
    };

    const getGradient = () => {
        let grad = 'conic-gradient(';
        let angle = 0;
        const step = 360 / ROULETTE_SEGMENTS.length;
        ROULETTE_SEGMENTS.forEach((seg, i) => {
            const color = SEGMENT_COLORS[seg];
            grad += `${color} ${angle}deg ${angle + step}deg${i === ROULETTE_SEGMENTS.length - 1 ? '' : ','}`;
            angle += step;
        });
        grad += ')';
        return grad;
    };

    return (
        <div className="fixed inset-0 z-50 bg-gray-900 flex flex-col animate-fade-in">
            <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700 shadow-md z-20">
                <button onClick={close} disabled={spinning} className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"><ArrowLeft /></button>
                <div className="text-green-400 font-bold bg-gray-900 px-4 py-1 rounded-full border border-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.2)]">${user.balance.toLocaleString()}</div>
            </div>

            {/* History */}
            <div className="bg-gray-800/50 p-3 flex justify-center gap-2 overflow-hidden border-b border-gray-700 shadow-inner">
                {history.map((h, i) => (
                    <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-black shadow-lg transform transition-all border border-black/20`} style={{ backgroundColor: SEGMENT_COLORS[h], opacity: i === 0 ? 1 : 0.6 - (i * 0.05) }}>x{h}</div>
                ))}
            </div>

            <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden bg-[radial-gradient(circle_at_center,_#1f2937_0%,_#111827_100%)]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[135px] z-30 drop-shadow-2xl">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="white"><path d="M12 2L12 22" stroke="white" strokeWidth="3" strokeLinecap="round" /><path d="M7 2L12 12L17 2" fill="white" /></svg>
                </div>

                <div className="relative">
                    <div className="w-64 h-64 rounded-full bg-gray-800 border-8 border-gray-700 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center">
                        <div className="w-full h-full rounded-full transition-transform duration-[5000ms] cubic-bezier(0.15, 0, 0.10, 1)" style={{ background: getGradient(), transform: `rotate(${rotation}deg)` }} />
                        <div className="absolute w-20 h-20 bg-gray-900 rounded-full border-4 border-gray-700 shadow-xl flex items-center justify-center z-10"><Disc size={32} className="text-gray-600" /></div>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-gray-800 border-t border-gray-700 space-y-4 shadow-[0_-10px_30px_rgba(0,0,0,0.3)] z-20">
                <div className="flex gap-2">
                    <div className="relative flex-1"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span><input type="number" value={bet} disabled={spinning} onChange={e => setBet(Number(e.target.value))} className="w-full bg-gray-900 p-3 pl-6 rounded-xl text-white font-bold border border-gray-600 focus:border-blue-500 outline-none transition-colors" /></div>
                    <button onClick={() => setBet(Math.floor(user.balance))} className="bg-gray-700 px-4 rounded-xl font-bold text-gray-300 hover:bg-gray-600 transition-colors">MAX</button>
                    <button onClick={() => setBet(Math.floor(bet / 2))} className="bg-gray-700 px-4 rounded-xl font-bold text-gray-300 hover:bg-gray-600 transition-colors">1/2</button>
                    <button onClick={() => setBet(bet * 2)} className="bg-gray-700 px-4 rounded-xl font-bold text-gray-300 hover:bg-gray-600 transition-colors">x2</button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                    <button disabled={spinning} onClick={() => spin(2)} className="bg-gray-200 py-4 rounded-xl font-black text-gray-900 text-xl hover:bg-white shadow-[0_4px_0_#9ca3af] active:shadow-none active:translate-y-1 transition-all disabled:opacity-50">2x</button>
                    <button disabled={spinning} onClick={() => spin(3)} className="bg-red-500 py-4 rounded-xl font-black text-white text-xl hover:bg-red-400 shadow-[0_4px_0_#991b1b] active:shadow-none active:translate-y-1 transition-all disabled:opacity-50">3x</button>
                    <button disabled={spinning} onClick={() => spin(5)} className="bg-green-500 py-4 rounded-xl font-black text-white text-xl hover:bg-green-400 shadow-[0_4px_0_#166534] active:shadow-none active:translate-y-1 transition-all disabled:opacity-50">5x</button>
                    <button disabled={spinning} onClick={() => spin(10)} className="bg-yellow-500 py-4 rounded-xl font-black text-black text-xl hover:bg-yellow-400 shadow-[0_4px_0_#a16207] active:shadow-none active:translate-y-1 transition-all disabled:opacity-50">10x</button>
                </div>
            </div>
        </div>
    )
}

const CrashGame = ({ close, user, setUser, showNotify }) => {
    const [bet, setBet] = useState(100);
    const [multiplier, setMultiplier] = useState(1.00);
    const [gameState, setGameState] = useState('idle');
    const [crashPoint, setCrashPoint] = useState(0);

    useEffect(() => {
        let interval;
        if (gameState === 'running') {
            interval = setInterval(() => {
                setMultiplier(prev => {
                    const next = prev + 0.01 + (prev * 0.002);
                    if (next >= crashPoint) { setGameState('crashed'); return crashPoint; }
                    return next;
                });
            }, 50);
        }
        return () => clearInterval(interval);
    }, [gameState, crashPoint]);

    const startGame = () => {
        if (user.balance < bet) { showNotify("Не хватает денег", "danger"); return; }
        setUser(p => ({ ...p, balance: p.balance - bet }));
        const r = Math.random();
        let cp = 1.0;
        if (r < 0.3) cp = 1.0 + Math.random() * 0.2;
        else if (r < 0.8) cp = 1.2 + Math.random() * 1.5;
        else cp = 2.0 + Math.random() * 5.0;
        setCrashPoint(cp);
        setMultiplier(1.00);
        setGameState('running');
    };

    const cashOut = () => {
        if (gameState !== 'running') return;
        setGameState('cashed');
        const win = Math.floor(bet * multiplier);
        setUser(p => ({ ...p, balance: p.balance + win }));
        showNotify(`Забрал: $${win}`, 'success');
    };

    return (
        <div className="fixed inset-0 z-50 bg-gray-900 flex flex-col p-4 animate-fade-in">
            <div className="flex items-center justify-between mb-4"><button onClick={close} disabled={gameState === 'running'} className="p-2 rounded-full bg-gray-800"><ArrowLeft /></button><div className="text-green-400 font-bold">${user.balance}</div></div>
            <div className="flex-1 bg-gray-800 rounded-3xl border border-gray-700 relative overflow-hidden flex items-center justify-center flex-col">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(50,50,50,0.5)_0%,_transparent_70%)]"></div>
                <div className={`text-6xl font-black tabular-nums relative z-10 ${gameState === 'crashed' ? 'text-red-500' : gameState === 'cashed' ? 'text-green-500' : 'text-white'}`}>{multiplier.toFixed(2)}x</div>
                <div className="text-gray-400 mt-2 font-bold uppercase tracking-widest text-sm relative z-10">{gameState === 'running' ? 'Растёт...' : gameState === 'crashed' ? 'CRASHED' : gameState === 'cashed' ? 'CASHED OUT' : 'Готов'}</div>
            </div>
            <div className="mt-6 space-y-4">
                <div className="flex gap-2"><input type="number" value={bet} disabled={gameState === 'running'} onChange={e => setBet(Number(e.target.value))} className="bg-gray-800 flex-1 p-3 rounded-xl text-white font-bold text-center border border-gray-700" /></div>
                {gameState === 'running' ? (<button onClick={cashOut} className="w-full bg-green-500 p-4 rounded-xl font-bold text-black text-xl hover:bg-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all">ЗАБРАТЬ ${(bet * multiplier).toFixed(0)}</button>) : (<button onClick={startGame} className="w-full bg-blue-600 p-4 rounded-xl font-bold text-white text-xl hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)]">СТАРТ</button>)}
            </div>
        </div>
    )
}