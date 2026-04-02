import { useState, useEffect, useCallback, useRef } from 'react';
import { papers, Paper, ComprehensionQ } from './data/papers';

// ==================== TYPES ====================
interface Answers {
  mcq: (number | null)[];
  short: { chosen: ('main' | 'alt')[]; texts: string[] };
  vocab: string[];
  comp: { chosen: ('main' | 'alt')[]; texts: string[][] };
  long: { chosen: ('main' | 'alt')[]; texts: string[] };
}

function createEmptyAnswers(): Answers {
  return {
    mcq: Array(10).fill(null),
    short: { chosen: Array(5).fill('main'), texts: Array(5).fill('') },
    vocab: Array(5).fill(''),
    comp: { chosen: Array(3).fill('main'), texts: [['', ''], ['', ''], ['', '']] },
    long: { chosen: Array(2).fill('main'), texts: Array(2).fill('') },
  };
}

// ==================== TIMER COMPONENT ====================
function Timer({ isActive, onTimeUp }: { isActive: boolean; onTimeUp: () => void }) {
  const [seconds, setSeconds] = useState(150 * 60); // 2:30 hours
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isActive && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) { onTimeUp(); return 0; }
          return s - 1;
        });
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isActive, seconds, onTimeUp]);

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pct = (seconds / (150 * 60)) * 100;
  const isLow = seconds < 600;

  return (
    <div className={`flex items-center gap-3 px-4 py-2 rounded-xl ${isLow ? 'bg-red-900/30 border border-red-500/40' : 'glass-card'}`}>
      <svg width="36" height="36" viewBox="0 0 36 36" className="transform -rotate-90">
        <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(100,116,139,0.2)" strokeWidth="3" />
        <circle cx="18" cy="18" r="15" fill="none" stroke={isLow ? '#ef4444' : '#d4af37'} strokeWidth="3"
          strokeDasharray={`${2 * Math.PI * 15}`}
          strokeDashoffset={`${2 * Math.PI * 15 * (1 - pct / 100)}`}
          strokeLinecap="round" className="progress-ring" />
      </svg>
      <div className="font-latin">
        <div className="text-xs text-slate-400">باقی وقت</div>
        <div className={`text-lg font-bold tabular-nums ${isLow ? 'text-red-400' : 'text-amber-300'}`}>
          {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
        </div>
      </div>
    </div>
  );
}

// ==================== LANDING PAGE ====================
function Landing({ onSelect }: { onSelect: (id: number) => void }) {
  return (
    <div className="min-h-screen islamic-pattern">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="star-decoration" style={{ top: '15%', right: '20%', animationDelay: '0s' }} />
          <div className="star-decoration" style={{ top: '30%', right: '40%', animationDelay: '1s' }} />
          <div className="star-decoration" style={{ top: '20%', left: '30%', animationDelay: '2s' }} />
          <div className="star-decoration" style={{ top: '45%', right: '15%', animationDelay: '0.5s' }} />
          <div className="star-decoration" style={{ top: '35%', left: '15%', animationDelay: '1.5s' }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 pt-12 pb-8 text-center">
          {/* Bismillah */}
          <div className="font-arabic text-2xl md:text-3xl text-amber-300/80 mb-6 animate-fade-in-up">
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </div>

          <div className="ornament-line max-w-xs mx-auto mb-8" />

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-bold mb-4 animate-fade-in-up delay-100" style={{ animationFillMode: 'both' }}>
            <span className="gold-gradient">ترجمۂ قرآنِ مجید</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-slate-300 mb-2 animate-fade-in-up delay-200" style={{ animationFillMode: 'both' }}>
            پریکٹس پیپرز — ایس ایس سی-I
          </h2>
          <p className="text-sm md:text-base text-slate-400 mb-2 animate-fade-in-up delay-300" style={{ animationFillMode: 'both' }}>
            قومی نصاب 2022-23 &nbsp;|&nbsp; براۓ سیشن 2025-26 و مابعد
          </p>
          <p className="text-sm text-slate-500 animate-fade-in-up delay-300" style={{ animationFillMode: 'both' }}>
            (Inclusive Scheme of Studies 2024)
          </p>

          <div className="ornament-line max-w-xs mx-auto mt-8 mb-4" />

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mt-8 animate-fade-in-up delay-400" style={{ animationFillMode: 'both' }}>
            {[
              { label: 'پریکٹس پیپرز', value: '۵', icon: '📝' },
              { label: 'کل نمبر', value: '۵۰', icon: '⭐' },
              { label: 'وقت', value: '2:30', icon: '⏱️' },
              { label: 'سورتیں', value: '۱۷', icon: '📖' },
            ].map((s, i) => (
              <div key={i} className="glass-card rounded-xl px-5 py-3 min-w-[100px]">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-xl font-bold text-amber-300">{s.value}</div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Paper Cards */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h3 className="text-2xl font-bold text-center mb-2 text-amber-200">پیپر منتخب کریں</h3>
        <p className="text-center text-slate-400 mb-10 text-sm">کسی بھی پیپر پر کلک کر کے حل کرنا شروع کریں</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {papers.map((p, idx) => {
            const saved = localStorage.getItem(`paper_${p.id}`);
            const hasSaved = !!saved;
            return (
              <div
                key={p.id}
                className="paper-card rounded-2xl p-6 cursor-pointer group"
                onClick={() => onSelect(p.id)}
                style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-700/20 flex items-center justify-center border border-amber-500/30 group-hover:border-amber-400/60 transition-colors">
                    <span className="text-2xl font-bold gold-gradient font-latin">{p.id}</span>
                  </div>
                  {hasSaved && (
                    <span className="px-3 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      محفوظ شدہ ✓
                    </span>
                  )}
                </div>

                <h4 className="text-lg font-bold text-amber-200 mb-2">
                  پریکٹس پیپر {['۱', '۲', '۳', '۴', '۵'][idx]}
                </h4>

                <div className="space-y-2 text-sm text-slate-400 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400/60">◈</span>
                    <span>کل نمبر: ۵۰</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400/60">◈</span>
                    <span>وقت: ۲ گھنٹے ۳۰ منٹ</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400/60">◈</span>
                    <span>حصہ اول: MCQs | حصہ دوم: مختصر جوابات | حصہ سوم: تفصیلی جوابات</span>
                  </div>
                </div>

                <button className="w-full py-2.5 rounded-lg btn-primary text-sm mt-2 group-hover:shadow-lg">
                  پیپر حل کریں ←
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="mt-16 glass-card rounded-2xl p-6 md:p-8">
          <h4 className="text-lg font-bold text-amber-200 mb-4 text-center">ہدایات</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-400">
            <div className="flex gap-3">
              <span className="text-amber-400 text-lg">۱</span>
              <span>حصہ اول میں MCQs کے لیے صحیح جواب کا انتخاب کریں (10 نمبر)</span>
            </div>
            <div className="flex gap-3">
              <span className="text-amber-400 text-lg">۲</span>
              <span>حصہ دوم میں مختصر جوابات دیے گئے خانوں میں لکھیں (24 نمبر)</span>
            </div>
            <div className="flex gap-3">
              <span className="text-amber-400 text-lg">۳</span>
              <span>حصہ سوم میں تفصیلی جوابات لکھیں (16 نمبر)</span>
            </div>
            <div className="flex gap-3">
              <span className="text-amber-400 text-lg">۴</span>
              <span>آپ کے جوابات خود بخود محفوظ ہو جاتے ہیں — بعد میں واپس آ کر جاری رکھ سکتے ہیں</span>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center py-8 text-xs text-slate-600 border-t border-slate-800/50">
        ترجمۂ قرآنِ مجید — پریکٹس پیپرز SSC-I &nbsp;|&nbsp; قومی نصاب 2022-23
      </footer>
    </div>
  );
}

// ==================== PAPER SOLVER ====================
function PaperSolver({ paper, onBack }: { paper: Paper; onBack: () => void }) {
  const [answers, setAnswers] = useState<Answers>(() => {
    const saved = localStorage.getItem(`paper_${paper.id}`);
    if (saved) { try { return JSON.parse(saved); } catch { /* */ } }
    return createEmptyAnswers();
  });
  const [timerActive, setTimerActive] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState<'A' | 'B' | 'C'>('A');

  // Auto-save
  useEffect(() => {
    const t = setTimeout(() => {
      localStorage.setItem(`paper_${paper.id}`, JSON.stringify(answers));
    }, 500);
    return () => clearTimeout(t);
  }, [answers, paper.id]);

  // Progress
  const calcProgress = useCallback(() => {
    let filled = 0, total = 0;
    // MCQ: 10
    total += 10;
    filled += answers.mcq.filter(x => x !== null).length;
    // Short: 5
    total += 5;
    filled += answers.short.texts.filter(x => x.trim().length > 0).length;
    // Vocab: 5
    total += 5;
    filled += answers.vocab.filter(x => x.trim().length > 0).length;
    // Comp: 6 sub-questions
    total += 6;
    answers.comp.texts.forEach(arr => { filled += arr.filter(x => x.trim().length > 0).length; });
    // Long: 2
    total += 2;
    filled += answers.long.texts.filter(x => x.trim().length > 0).length;
    return Math.round((filled / total) * 100);
  }, [answers]);

  const progress = calcProgress();

  const mcqScore = submitted ? answers.mcq.reduce((acc: number, val, i) => acc + (val === paper.sectionA[i].correct ? 1 : 0), 0) : null;

  const updateMCQ = (idx: number, val: number) => {
    if (submitted) return;
    setAnswers(a => {
      const mcq = [...a.mcq];
      mcq[idx] = val;
      return { ...a, mcq };
    });
  };

  const updateShort = (idx: number, text: string) => {
    if (submitted) return;
    setAnswers(a => {
      const texts = [...a.short.texts];
      texts[idx] = text;
      return { ...a, short: { ...a.short, texts } };
    });
  };

  const toggleShortChoice = (idx: number) => {
    if (submitted) return;
    setAnswers(a => {
      const chosen = [...a.short.chosen] as ('main' | 'alt')[];
      chosen[idx] = chosen[idx] === 'main' ? 'alt' : 'main';
      return { ...a, short: { ...a.short, chosen } };
    });
  };

  const updateVocab = (idx: number, text: string) => {
    if (submitted) return;
    setAnswers(a => {
      const vocab = [...a.vocab];
      vocab[idx] = text;
      return { ...a, vocab };
    });
  };

  const updateComp = (qIdx: number, subIdx: number, text: string) => {
    if (submitted) return;
    setAnswers(a => {
      const texts = a.comp.texts.map(arr => [...arr]);
      texts[qIdx][subIdx] = text;
      return { ...a, comp: { ...a.comp, texts } };
    });
  };

  const toggleCompChoice = (idx: number) => {
    if (submitted) return;
    setAnswers(a => {
      const chosen = [...a.comp.chosen] as ('main' | 'alt')[];
      chosen[idx] = chosen[idx] === 'main' ? 'alt' : 'main';
      return { ...a, comp: { ...a.comp, chosen } };
    });
  };

  const updateLong = (idx: number, text: string) => {
    if (submitted) return;
    setAnswers(a => {
      const texts = [...a.long.texts];
      texts[idx] = text;
      return { ...a, long: { ...a.long, texts } };
    });
  };

  const toggleLongChoice = (idx: number) => {
    if (submitted) return;
    setAnswers(a => {
      const chosen = [...a.long.chosen] as ('main' | 'alt')[];
      chosen[idx] = chosen[idx] === 'main' ? 'alt' : 'main';
      return { ...a, long: { ...a.long, chosen } };
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimerActive(false);
    setShowConfirm(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers(createEmptyAnswers());
    setSubmitted(false);
    setTimerActive(true);
    localStorage.removeItem(`paper_${paper.id}`);
  };

  const optLabels = ['الف', 'ب', 'ج', 'د'];
  const urduNums = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];

  const renderComprehension = (comp: ComprehensionQ, qIdx: number) => {
    const isAlt = answers.comp.chosen[qIdx] === 'alt';
    const active = isAlt && comp.alt ? comp.alt : comp;

    return (
      <div key={qIdx} className="glass-card rounded-2xl p-5 md:p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-amber-300 font-bold">سوال {urduNums[qIdx]} — (3 نمبر)</h5>
          {comp.alt && (
            <button
              onClick={() => toggleCompChoice(qIdx)}
              className={`text-xs px-3 py-1.5 rounded-lg transition-all ${isAlt ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700/50 text-slate-400 border border-slate-600/30'}`}
            >
              {isAlt ? '✓ متبادل سوال' : 'متبادل سوال دیکھیں'}
            </button>
          )}
        </div>

        {/* Ayah */}
        <div className="bg-slate-900/60 rounded-xl p-4 mb-4 border border-amber-500/10">
          <p className="font-arabic text-xl md:text-2xl text-amber-100 leading-loose text-center mb-3">
            {active.ayah}
          </p>
          <div className="ornament-line max-w-32 mx-auto my-3" />
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            <span className="text-amber-400 font-bold">ترجمہ: </span>
            {active.translation}
          </p>
        </div>

        {/* Sub-questions */}
        {active.subQuestions.map((sq, si) => (
          <div key={si} className="mb-4">
            <label className="block text-sm text-slate-300 mb-2">
              <span className="text-amber-400 ml-1">۔{si + 1}</span> {sq.q}
              <span className="text-xs text-slate-500 mr-2">({String(sq.marks).padStart(2, '0')} نمبر)</span>
            </label>
            <textarea
              value={answers.comp.texts[qIdx]?.[si] || ''}
              onChange={e => updateComp(qIdx, si, e.target.value)}
              disabled={submitted}
              rows={sq.marks >= 2 ? 4 : 2}
              className="answer-textarea w-full rounded-xl px-4 py-3"
              placeholder="یہاں جواب لکھیں..."
            />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen islamic-pattern">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-amber-500/10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-slate-400 hover:text-amber-300 transition-colors text-sm flex items-center gap-1">
              → واپس
            </button>
            <div className="h-6 w-px bg-slate-700" />
            <h1 className="text-base md:text-lg font-bold text-amber-200">
              پریکٹس پیپر {paper.id}
            </h1>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Progress */}
            <div className="glass-card rounded-xl px-4 py-2 flex items-center gap-2">
              <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-l from-amber-400 to-amber-600 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs text-slate-400 font-latin">{progress}%</span>
            </div>

            <Timer isActive={timerActive} onTimeUp={() => setShowConfirm(true)} />

            {submitted && mcqScore !== null && (
              <div className="glass-card rounded-xl px-4 py-2">
                <span className="text-xs text-slate-400">MCQ سکور: </span>
                <span className="text-amber-300 font-bold font-latin">{mcqScore}/10</span>
              </div>
            )}
          </div>
        </div>

        {/* Section Tabs */}
        <div className="max-w-5xl mx-auto px-4 pb-2 flex gap-2">
          {([['A', 'حصہ اول — MCQs (10 نمبر)'], ['B', 'حصہ دوم — مختصر جوابات (24 نمبر)'], ['C', 'حصہ سوم — تفصیلی جوابات (16 نمبر)']] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`text-xs md:text-sm px-3 py-1.5 rounded-lg transition-all ${activeSection === key
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-slate-500 hover:text-slate-300'
                }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Paper Header */}
      <div className="max-w-5xl mx-auto px-4 pt-8 pb-4 text-center">
        <p className="font-arabic text-xl text-amber-300/60 mb-3">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
        <h2 className="text-xl md:text-2xl font-bold gold-gradient mb-1">ترجمۂ قرآنِ مجید ایس ایس سی-I</h2>
        <p className="text-sm text-slate-400">کل نمبر: ۵۰ &nbsp;|&nbsp; وقت: ۲ گھنٹے ۳۰ منٹ</p>
        <div className="ornament-line max-w-xs mx-auto mt-4" />
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 pb-20">

        {/* ============ SECTION A ============ */}
        {activeSection === 'A' && (
          <div className="animate-fade-in-up">
            <div className="section-header rounded-lg px-5 py-3 mb-6">
              <h3 className="text-lg font-bold text-amber-200">حصہ اول — کثیر الانتخابی سوالات</h3>
              <p className="text-xs text-slate-400 mt-1">کل نمبر: ۱۰ &nbsp;|&nbsp; وقت: ۱۵ منٹ &nbsp;|&nbsp; ہر سوال ۱ نمبر</p>
            </div>

            <p className="text-sm text-slate-400 mb-6">
              سوال نمبر 1: ہر سوال کے سامنے دیے گئے درست جواب کا انتخاب کریں۔ (10=1×10)
            </p>

            <div className="space-y-4">
              {paper.sectionA.map((mcq, idx) => {
                const isCorrect = submitted && answers.mcq[idx] === mcq.correct;
                const isWrong = submitted && answers.mcq[idx] !== null && answers.mcq[idx] !== mcq.correct;
                return (
                  <div key={idx} className={`glass-card rounded-2xl p-5 transition-all ${isCorrect ? 'border-emerald-500/40' : isWrong ? 'border-red-500/40' : ''}`}>
                    <div className="flex items-start gap-3 mb-3">
                      <span className="text-amber-400 font-bold font-latin text-sm mt-1 min-w-[24px]">{urduNums[idx]}.</span>
                      <p className="text-base text-slate-200">{mcq.question}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mr-8">
                      {mcq.options.map((opt, oi) => {
                        const sel = answers.mcq[idx] === oi;
                        const showCorrect = submitted && oi === mcq.correct;
                        const showWrong = submitted && sel && oi !== mcq.correct;
                        return (
                          <button
                            key={oi}
                            onClick={() => updateMCQ(idx, oi)}
                            disabled={submitted}
                            className={`mcq-option rounded-xl px-4 py-2.5 text-right flex items-center gap-3 ${sel && !submitted ? 'selected' : ''} ${showCorrect ? '!border-emerald-400 !bg-emerald-500/10' : ''} ${showWrong ? '!border-red-400 !bg-red-500/10' : ''}`}
                          >
                            <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold shrink-0 transition-all ${sel ? 'border-amber-400 bg-amber-400/20 text-amber-300' : 'border-slate-600 text-slate-500'} ${showCorrect ? '!border-emerald-400 !bg-emerald-400/20 !text-emerald-300' : ''} ${showWrong ? '!border-red-400 !bg-red-400/20 !text-red-300' : ''}`}>
                              {optLabels[oi]}
                            </span>
                            <span className={`text-sm ${sel ? 'text-amber-200' : 'text-slate-400'} ${showCorrect ? '!text-emerald-200' : ''} ${showWrong ? '!text-red-200' : ''}`}>
                              {opt}
                            </span>
                            {showCorrect && <span className="mr-auto text-emerald-400">✓</span>}
                            {showWrong && <span className="mr-auto text-red-400">✗</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-center mt-8">
              <button onClick={() => setActiveSection('B')} className="btn-primary px-8 py-3 rounded-xl text-sm">
                حصہ دوم پر جائیں ←
              </button>
            </div>
          </div>
        )}

        {/* ============ SECTION B ============ */}
        {activeSection === 'B' && (
          <div className="animate-fade-in-up">
            <div className="section-header rounded-lg px-5 py-3 mb-6">
              <h3 className="text-lg font-bold text-amber-200">حصہ دوم</h3>
              <p className="text-xs text-slate-400 mt-1">کل نمبر: ۲۴ &nbsp;|&nbsp; وقت: ۲ گھنٹے ۱۵ منٹ</p>
            </div>

            {/* (الف) Short Questions */}
            <div className="mb-10">
              <h4 className="text-base font-bold text-amber-300 mb-2">
                سوال نمبر 2 — (الف) مختصر جوابات (10=2×5)
              </h4>
              <p className="text-xs text-slate-500 mb-6">ہر سوال کا جواب لکھیں یا متبادل سوال کا انتخاب کریں</p>

              <div className="space-y-5">
                {paper.sectionB_short.map((sq, idx) => {
                  const isAlt = answers.short.chosen[idx] === 'alt';
                  return (
                    <div key={idx} className="glass-card rounded-2xl p-5">
                      <div className="flex items-start justify-between mb-3 gap-2">
                        <div className="flex items-start gap-2">
                          <span className="text-amber-400 font-bold font-latin text-sm">{urduNums[idx]}.</span>
                          <p className="text-sm text-slate-200">{isAlt ? sq.alternative : sq.question}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-slate-500">({isAlt ? sq.altMarks : sq.marks} نمبر)</span>
                          <button
                            onClick={() => toggleShortChoice(idx)}
                            className={`text-xs px-2.5 py-1 rounded-lg transition-all ${isAlt ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700/50 text-slate-400 border border-slate-600/30 hover:border-slate-500'}`}
                          >
                            {isAlt ? 'اصل سوال' : 'یا'}
                          </button>
                        </div>
                      </div>
                      <textarea
                        value={answers.short.texts[idx]}
                        onChange={e => updateShort(idx, e.target.value)}
                        disabled={submitted}
                        rows={3}
                        className="answer-textarea w-full rounded-xl px-4 py-3"
                        placeholder="یہاں مختصر جواب لکھیں..."
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* (ب) Vocabulary */}
            <div className="mb-10">
              <h4 className="text-base font-bold text-amber-300 mb-2">
                (ب) — الفاظ کے معانی (5=1×5)
              </h4>
              <p className="text-xs text-slate-500 mb-6">درج ذیل الفاظ کے معانی تحریر کریں</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {paper.sectionB_vocab.map((v, idx) => (
                  <div key={idx} className="vocab-box">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-500 font-latin">{urduNums[idx]}.</span>
                      <span className="text-xs text-slate-500">(1 نمبر)</span>
                    </div>
                    <p className="font-arabic text-xl text-amber-200 text-center mb-3">{v.word}</p>
                    <input
                      type="text"
                      value={answers.vocab[idx]}
                      onChange={e => updateVocab(idx, e.target.value)}
                      disabled={submitted}
                      className="answer-textarea w-full rounded-lg px-3 py-2 text-sm"
                      placeholder="معنی لکھیں..."
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* (ج) Comprehension */}
            <div className="mb-10">
              <h4 className="text-base font-bold text-amber-300 mb-2">
                (ج) — آیات کی تفہیم (9=3×3)
              </h4>
              <p className="text-xs text-slate-500 mb-6">درج ذیل آیات اور ان کا ترجمہ پڑھیں اور سوالات کے جوابات تحریر کریں</p>

              {paper.sectionB_comp.map((comp, idx) => renderComprehension(comp, idx))}
            </div>

            <div className="flex justify-between mt-8">
              <button onClick={() => setActiveSection('A')} className="btn-secondary px-6 py-3 rounded-xl text-sm">
                ← حصہ اول
              </button>
              <button onClick={() => setActiveSection('C')} className="btn-primary px-8 py-3 rounded-xl text-sm">
                حصہ سوم پر جائیں ←
              </button>
            </div>
          </div>
        )}

        {/* ============ SECTION C ============ */}
        {activeSection === 'C' && (
          <div className="animate-fade-in-up">
            <div className="section-header rounded-lg px-5 py-3 mb-6">
              <h3 className="text-lg font-bold text-amber-200">حصہ سوم — تفصیلی جوابات</h3>
              <p className="text-xs text-slate-400 mt-1">کل نمبر: ۱۶ &nbsp;|&nbsp; ہر سوال ۸ نمبر</p>
            </div>

            <p className="text-sm text-slate-400 mb-6">
              مندرجہ ذیل سوالات کے تفصیلی جوابات تحریر کریں۔ (16=2×8)
            </p>

            <div className="space-y-6">
              {paper.sectionC.map((lq, idx) => {
                const isAlt = answers.long.chosen[idx] === 'alt';
                return (
                  <div key={idx} className="glass-card rounded-2xl p-5 md:p-6">
                    <div className="flex items-start justify-between mb-4 gap-2">
                      <div className="flex items-start gap-2">
                        <span className="text-amber-400 font-bold text-lg">سوال {idx + 3}۔</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-slate-500">({isAlt ? lq.altMarks : lq.marks} نمبر)</span>
                        <button
                          onClick={() => toggleLongChoice(idx)}
                          className={`text-xs px-3 py-1.5 rounded-lg transition-all ${isAlt ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700/50 text-slate-400 border border-slate-600/30 hover:border-slate-500'}`}
                        >
                          {isAlt ? '✓ متبادل سوال' : 'متبادل سوال دیکھیں'}
                        </button>
                      </div>
                    </div>

                    <p className="text-base text-slate-200 mb-4 leading-relaxed">
                      {isAlt ? lq.alternative : lq.question}
                    </p>

                    <textarea
                      value={answers.long.texts[idx]}
                      onChange={e => updateLong(idx, e.target.value)}
                      disabled={submitted}
                      rows={12}
                      className="answer-textarea w-full rounded-xl px-4 py-4"
                      placeholder="یہاں تفصیلی جواب لکھیں..."
                    />

                    <div className="flex justify-end mt-2">
                      <span className="text-xs text-slate-600 font-latin">
                        {answers.long.texts[idx].length} حروف
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Submit Area */}
            <div className="mt-10">
              {!submitted ? (
                <div className="glass-card rounded-2xl p-6 text-center">
                  <h4 className="text-lg font-bold text-amber-200 mb-2">پیپر مکمل ہو گیا؟</h4>
                  <p className="text-sm text-slate-400 mb-4">جمع کروانے کے بعد MCQs کے نتائج دکھائے جائیں گے</p>
                  <div className="flex justify-center gap-4 flex-wrap">
                    <button onClick={() => setActiveSection('A')} className="btn-secondary px-6 py-3 rounded-xl text-sm">
                      ← حصہ اول پر جائیں
                    </button>
                    <button onClick={() => setShowConfirm(true)} className="btn-primary px-8 py-3 rounded-xl text-sm">
                      پیپر جمع کروائیں ✓
                    </button>
                  </div>
                </div>
              ) : (
                <div className="glass-card rounded-2xl p-6 text-center border-emerald-500/30">
                  <div className="text-4xl mb-3">✅</div>
                  <h4 className="text-lg font-bold text-emerald-300 mb-2">پیپر جمع ہو گیا!</h4>
                  <p className="text-sm text-slate-400 mb-1">MCQ سکور: <span className="text-amber-300 font-bold font-latin">{mcqScore}/10</span></p>
                  <p className="text-xs text-slate-500 mb-4">مختصر اور تفصیلی جوابات کا جائزہ خود لیں</p>
                  <div className="flex justify-center gap-4 flex-wrap">
                    <button onClick={handleReset} className="btn-secondary px-6 py-3 rounded-xl text-sm">
                      دوبارہ حل کریں
                    </button>
                    <button onClick={onBack} className="btn-primary px-6 py-3 rounded-xl text-sm">
                      واپس جائیں
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-start mt-6">
              <button onClick={() => setActiveSection('B')} className="btn-secondary px-6 py-3 rounded-xl text-sm">
                ← حصہ دوم
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="glass-card-dark rounded-2xl p-6 md:p-8 max-w-md w-full gold-border-strong animate-fade-in-up">
            <div className="text-center">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-amber-200 mb-3">پیپر جمع کروائیں؟</h3>
              <p className="text-sm text-slate-400 mb-2">آپ نے {progress}% سوالات مکمل کیے ہیں۔</p>
              <p className="text-xs text-slate-500 mb-6">جمع کروانے کے بعد جوابات تبدیل نہیں ہوں گے۔</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => setShowConfirm(false)} className="btn-secondary px-6 py-2.5 rounded-xl text-sm">
                  واپس جائیں
                </button>
                <button onClick={handleSubmit} className="btn-primary px-6 py-2.5 rounded-xl text-sm">
                  جمع کروائیں ✓
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [selectedPaper, setSelectedPaper] = useState<number | null>(null);

  const paper = selectedPaper !== null ? papers.find(p => p.id === selectedPaper) : null;

  if (paper) {
    return <PaperSolver paper={paper} onBack={() => setSelectedPaper(null)} />;
  }

  return <Landing onSelect={setSelectedPaper} />;
}
