import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  Coffee,
  Droplet,
  Heart,
  Loader2,
  MessageCircle,
  Moon,
  RefreshCw,
  Send,
  Sparkles,
  Star,
  Sun,
  Utensils,
} from 'lucide-react';

const scheduleData = [
  { day: 1, date: '19.02', suhoor: '06:30', iftar: '18:34' },
  { day: 2, date: '20.02', suhoor: '06:27', iftar: '18:36' },
  { day: 3, date: '21.02', suhoor: '06:25', iftar: '18:38' },
  { day: 4, date: '22.02', suhoor: '06:23', iftar: '18:41' },
  { day: 5, date: '23.02', suhoor: '06:20', iftar: '18:43' },
  { day: 6, date: '24.02', suhoor: '06:18', iftar: '18:45' },
  { day: 7, date: '25.02', suhoor: '06:16', iftar: '18:47' },
  { day: 8, date: '26.02', suhoor: '06:13', iftar: '18:49' },
  { day: 9, date: '27.02', suhoor: '06:11', iftar: '18:51' },
  { day: 10, date: '28.02', suhoor: '06:09', iftar: '18:53' },
  { day: 11, date: '01.03', suhoor: '06:06', iftar: '18:55' },
  { day: 12, date: '02.03', suhoor: '06:04', iftar: '18:57' },
  { day: 13, date: '03.03', suhoor: '06:01', iftar: '18:59' },
  { day: 14, date: '04.03', suhoor: '05:59', iftar: '19:01' },
  { day: 15, date: '05.03', suhoor: '05:57', iftar: '19:03' },
  { day: 16, date: '06.03', suhoor: '05:54', iftar: '19:05' },
  { day: 17, date: '07.03', suhoor: '05:52', iftar: '19:07' },
  { day: 18, date: '08.03', suhoor: '05:49', iftar: '19:09' },
  { day: 19, date: '09.03', suhoor: '05:47', iftar: '19:11' },
  { day: 20, date: '10.03', suhoor: '05:44', iftar: '19:13' },
  { day: 21, date: '11.03', suhoor: '05:42', iftar: '19:15' },
  { day: 22, date: '12.03', suhoor: '05:39', iftar: '19:17' },
  { day: 23, date: '13.03', suhoor: '05:37', iftar: '19:19' },
  { day: 24, date: '14.03', suhoor: '05:34', iftar: '19:21' },
  { day: 25, date: '15.03', suhoor: '05:32', iftar: '19:23' },
  { day: 26, date: '16.03', suhoor: '05:29', iftar: '19:25' },
  { day: 27, date: '17.03', suhoor: '05:27', iftar: '19:26' },
  { day: 28, date: '18.03', suhoor: '05:24', iftar: '19:28' },
  { day: 29, date: '19.03', suhoor: '05:22', iftar: '19:30' },
];

const habitsList = [
  { id: 'fasting', label: 'Пост (Саум)', icon: Moon },
  { id: 'namaz', label: '5 обязательных намазов', icon: CheckCircle },
  { id: 'quran', label: 'Чтение Корана', icon: BookOpen },
  { id: 'sadaqa', label: 'Садака', icon: Heart },
  { id: 'taraweeh', label: 'Таравих намаз', icon: Star },
  { id: 'istighfar', label: 'Истигфар', icon: Droplet },
  { id: 'salawat', label: 'Салават', icon: Heart },
  { id: 'duha', label: 'Духа намаз', icon: Sun },
  { id: 'kaylula', label: 'Кайлюля', icon: Moon },
  { id: 'zikr', label: 'Зикр перед ифтаром', icon: BookOpen },
  { id: 'tahajjud', label: 'Тахаджуд', icon: Moon },
];

const barColor = (p) => (!p ? 'bg-gray-200' : p <= 25 ? 'bg-red-500' : p <= 50 ? 'bg-orange-400' : p <= 75 ? 'bg-yellow-400' : 'bg-emerald-500');

function Header({ activeTab, setActiveTab, inTelegram }) {
  const tabs = [
    ['tracker', 'Сегодня'],
    ['calendar', 'Календарь'],
    ['ai', 'AI'],
    ['info', 'Польза'],
  ];

  return (
    <header className="bg-emerald-700 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-md mx-auto flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">Духовный Марафон</h1>
            <p className="text-xs text-emerald-100">Месяц Рамадан</p>
          </div>
          {!inTelegram && <span className="text-[11px] bg-emerald-800 px-2 py-1 rounded">Web режим</span>}
        </div>
        <nav className="flex space-x-1 bg-emerald-800 rounded-lg p-1 overflow-x-auto">
          {tabs.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-3 py-1.5 rounded-md text-sm whitespace-nowrap ${
                activeTab === key ? 'bg-white text-emerald-800 font-medium' : 'text-emerald-100 hover:bg-emerald-700'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function DailyTracker({ currentDayIdx, setCurrentDayIdx, progress, toggleHabit, shareToTelegram, inTelegram }) {
  const dayData = scheduleData[currentDayIdx];
  const dayProgress = progress[dayData.date] || {};
  const completedCount = habitsList.filter((h) => dayProgress[h.id]).length;
  const percentage = Math.round((completedCount / habitsList.length) * 100);

  return (
    <div className="max-w-md mx-auto p-4 pb-24 space-y-6">
      <div className="bg-white rounded-2xl p-4 flex items-center justify-between border-b-4 border-emerald-500">
        <button onClick={() => currentDayIdx > 0 && setCurrentDayIdx((v) => v - 1)} disabled={currentDayIdx === 0}>
          <ArrowLeft className={currentDayIdx === 0 ? 'text-gray-300' : 'text-emerald-600'} />
        </button>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">{dayData.date}</h2>
          <p className="text-emerald-600">{dayData.day}-й день Рамадана</p>
        </div>
        <button onClick={() => currentDayIdx < scheduleData.length - 1 && setCurrentDayIdx((v) => v + 1)} disabled={currentDayIdx === scheduleData.length - 1}>
          <ArrowRight className={currentDayIdx === scheduleData.length - 1 ? 'text-gray-300' : 'text-emerald-600'} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-orange-50 rounded-xl p-4 text-center border border-orange-100">
          <Coffee className="mx-auto text-orange-400 mb-2" />
          <p className="text-xs text-gray-500">Конец Сухура</p>
          <p className="text-2xl font-bold">{dayData.suhoor}</p>
        </div>
        <div className="bg-indigo-50 rounded-xl p-4 text-center border border-indigo-100">
          <Moon className="mx-auto text-indigo-400 mb-2" />
          <p className="text-xs text-gray-500">Начало Ифтара</p>
          <p className="text-2xl font-bold">{dayData.iftar}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 border border-gray-100">
        <div className="flex justify-between text-sm mb-2">
          <span>Дневной прогресс</span>
          <span className="font-semibold">{percentage}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div className={`h-3 rounded-full ${barColor(percentage)}`} style={{ width: `${percentage}%` }} />
        </div>
      </div>

      <div className="space-y-2">
        {habitsList.map((habit) => {
          const Icon = habit.icon;
          const done = !!dayProgress[habit.id];
          return (
            <button
              key={habit.id}
              onClick={() => toggleHabit(dayData.date, habit.id)}
              className={`w-full flex items-center p-3 rounded-xl border ${done ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-gray-100'}`}
            >
              <Icon size={18} className={done ? 'text-emerald-600 mr-3' : 'text-gray-400 mr-3'} />
              <span className="flex-1 text-left text-sm">{habit.label}</span>
              {done && <CheckCircle size={18} className="text-emerald-500" />}
            </button>
          );
        })}
      </div>

      {inTelegram && (
        <button
          onClick={() => shareToTelegram({ date: dayData.date, day: dayData.day, percentage, completedCount })}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium"
        >
          Отправить прогресс в Telegram
        </button>
      )}
    </div>
  );
}

function CalendarView({ progress, setCurrentDayIdx, setActiveTab }) {
  return (
    <div className="max-w-md mx-auto p-4 pb-24">
      <h2 className="text-xl font-bold text-center mb-4">Ваш путь</h2>
      <div className="grid grid-cols-4 gap-2">
        {scheduleData.map((day, idx) => {
          const done = habitsList.filter((h) => progress[day.date]?.[h.id]).length;
          const pct = done / habitsList.length;
          const cls = !pct
            ? 'bg-gray-50 border-gray-200 text-gray-400'
            : pct <= 0.25
              ? 'bg-red-50 border-red-200 text-red-700'
              : pct <= 0.5
                ? 'bg-orange-50 border-orange-200 text-orange-700'
                : pct <= 0.75
                  ? 'bg-yellow-50 border-yellow-200 text-yellow-700'
                  : 'bg-emerald-500 border-emerald-600 text-white';
          return (
            <button
              key={day.date}
              onClick={() => {
                setCurrentDayIdx(idx);
                setActiveTab('tracker');
              }}
              className={`aspect-square rounded-xl border flex flex-col items-center justify-center ${cls}`}
            >
              <span className="text-xs font-semibold">{day.date}</span>
              <span className="text-[10px]">День {day.day}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function InfoSection() {
  return (
    <div className="max-w-md mx-auto p-4 pb-24 space-y-4">
      <div className="bg-white rounded-xl p-4 border border-gray-100">
        <h3 className="font-semibold mb-2">Дуа сухура</h3>
        <p className="text-right" dir="rtl">نَوَيْتُ أَنْ أَصُومَ صَوْمَ شَهْرِ رَمَضَانَ</p>
      </div>
      <div className="bg-white rounded-xl p-4 border border-gray-100">
        <h3 className="font-semibold mb-2">Дуа ифтара</h3>
        <p className="text-right" dir="rtl">اَللَّهُمَّ لَكَ صُمْتُ وَ بِكَ آمَنْتُ</p>
      </div>
    </div>
  );
}

function AIAssistant() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
  }, [response, loading, error]);

  const callGemini = async (customPrompt) => {
    const finalPrompt = customPrompt || prompt;
    if (!finalPrompt.trim()) return;
    if (!apiKey) {
      setError('Добавьте VITE_GEMINI_API_KEY в .env');
      return;
    }

    setLoading(true);
    setError('');
    setResponse('');

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: finalPrompt }] }],
            systemInstruction: { parts: [{ text: 'Ты исламский помощник по Рамадану. Отвечай на русском коротко.' }] },
          }),
        },
      );
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      setResponse(data.candidates?.[0]?.content?.parts?.[0]?.text || 'Пустой ответ, попробуйте снова.');
    } catch {
      setError('Сервис недоступен. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  const quick = useMemo(
    () => [
      ['Меню на Сухур', 'Предложи простой и сытный сухур.'],
      ['Меню на Ифтар', 'Предложи легкий и полезный ифтар.'],
      ['Дуа для души', 'Напиши короткое дуа с переводом.'],
      ['Совет дня', 'Дай духовный совет на сегодня.'],
    ],
    [],
  );

  return (
    <div className="max-w-md mx-auto p-4 pb-24 space-y-4">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 text-white">
        <div className="flex items-center gap-2">
          <Sparkles size={18} />
          <h2 className="font-bold">AI Наставник</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {quick.map(([title, q]) => (
          <button key={title} onClick={() => callGemini(q)} className="bg-white rounded-xl p-3 border text-sm text-left">
            <div className="flex items-center gap-2">
              {title.includes('Совет') ? <Star size={14} /> : title.includes('Дуа') ? <Heart size={14} /> : <Utensils size={14} />}
              {title}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border overflow-hidden">
        <div className="p-4 bg-gray-50 min-h-[220px]" ref={chatContainerRef}>
          {!response && !loading && !error && (
            <div className="text-center text-gray-400 pt-8">
              <MessageCircle className="mx-auto mb-2 opacity-30" />
              Выберите тему или задайте вопрос.
            </div>
          )}
          {loading && (
            <div className="text-center text-indigo-500 pt-8">
              <Loader2 className="mx-auto animate-spin mb-2" />AI думает...
            </div>
          )}
          {error && <div className="text-red-600 text-sm">{error}</div>}
          {response && (
            <div className="bg-white border rounded-xl p-3 space-y-1 text-sm">
              {response.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          )}
        </div>
        <div className="p-3 border-t flex gap-2">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && callGemini()}
            placeholder="Спроси о Рамадане..."
            className="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-sm outline-none"
          />
          <button onClick={() => callGemini()} className="bg-indigo-600 text-white p-2 rounded-xl disabled:opacity-50" disabled={loading || !prompt.trim()}>
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
          <button onClick={() => setResponse('')} className="text-gray-500 p-2">
            <RefreshCw size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('tracker');
  const [currentDayIdx, setCurrentDayIdx] = useState(0);
  const [inTelegram, setInTelegram] = useState(false);
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('ramadanTrackerProgress');
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ramadanTrackerProgress', JSON.stringify(progress));
    } catch {
      // no-op
    }
  }, [progress]);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setHeaderColor?.('#047857');
      setInTelegram(true);
    }

    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const idx = scheduleData.findIndex((d) => d.date === `${dd}.${mm}`);
    if (idx !== -1) setCurrentDayIdx(idx);
  }, []);

  const toggleHabit = (date, habitId) => {
    setProgress((prev) => {
      const day = prev[date] && typeof prev[date] === 'object' ? prev[date] : {};
      return { ...prev, [date]: { ...day, [habitId]: !day[habitId] } };
    });
  };

  const shareToTelegram = (payload) => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;
    tg.sendData(JSON.stringify({ type: 'ramadan_progress', ...payload }));
    tg.HapticFeedback?.notificationOccurred?.('success');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} inTelegram={inTelegram} />
      <main className="container mx-auto">
        {activeTab === 'tracker' && (
          <DailyTracker
            currentDayIdx={currentDayIdx}
            setCurrentDayIdx={setCurrentDayIdx}
            progress={progress}
            toggleHabit={toggleHabit}
            shareToTelegram={shareToTelegram}
            inTelegram={inTelegram}
          />
        )}
        {activeTab === 'calendar' && <CalendarView progress={progress} setCurrentDayIdx={setCurrentDayIdx} setActiveTab={setActiveTab} />}
        {activeTab === 'ai' && <AIAssistant />}
        {activeTab === 'info' && <InfoSection />}
      </main>
    </div>
  );
}
