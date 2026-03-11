import { useState } from 'react'

const initialLetterBody = `I am writing to express my enthusiastic interest in the position at your company. With my experience in full-stack development and a proven track record of architecting scalable cloud solutions, I am confident that my technical expertise and passion for innovative problem-solving align perfectly with your team's current goals.

Throughout my career, I have specialized in building robust distributed systems. At my previous role, I led the migration of a monolithic architecture to microservices, which resulted in a significant improvement in deployment frequency. I pride myself on writing clean, maintainable code.

What draws me to your company is your commitment to leveraging cutting-edge technology. I have long admired your team's contributions to open-source and your reputation for technical excellence.

Thank you for your time and consideration. I have attached my resume for your review and look forward to the possibility of discussing how my background and skills can contribute to the continued success of your team.`;

function App() {
  const [hiringTeam, setHiringTeam] = useState("Hiring Selection Committee");
  const [companyName, setCompanyName] = useState("Global Solutions Group");
  const [companyAddress, setCompanyAddress] = useState("123 Corporate Plaza, Suite 500\nLos Angeles, CA 90012");
  const [greeting, setGreeting] = useState("Dear Hiring Team,");
  const [letterBody, setLetterBody] = useState(initialLetterBody);

  const WORD_LIMIT = 220;

  const countWords = (text) => text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

  const handleLetterBodyChange = (text) => {
    const words = text.trim() === '' ? [] : text.trim().split(/\s+/);
    if (words.length <= WORD_LIMIT) {
      setLetterBody(text);
    } else {
      // Truncate to word limit preserving paragraph structure
      setLetterBody(text.split(/\s+/).slice(0, WORD_LIMIT).join(' '));
    }
  };

  const wordCount = countWords(letterBody);

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date();
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  const formattedDate = currentDate.toLocaleDateString('en-GB', options).toUpperCase();

  // Format body text respecting double-newline paragraph breaks
  const paragraphs = letterBody.split('\n\n').map((para, index) => (
    <p key={index}>{para}</p>
  ));

  return (
    <div className="flex min-h-screen bg-slate-200 w-full font-[\'Public_Sans\',sans-serif] text-slate-900">

      {/* ═══ EDITOR SIDEBAR ═══ */}
      <aside
        id="editor-sidebar"
        className="w-[380px] shrink-0 bg-white border-r border-slate-300 shadow-xl flex flex-col h-screen overflow-y-auto z-10"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 sticky top-0 bg-white/95 backdrop-blur z-20">
          <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: '#ec5b13' }}>
            <span className="material-symbols-outlined">edit_document</span>
            CoverLetterPro
          </h2>
          <p className="text-sm text-slate-500 mt-1">Fill the details to generate your letter.</p>
        </div>

        {/* Form Fields */}
        <div className="p-6 flex flex-col gap-5 flex-1">
          <FieldInput label="Hiring Team / Contact" value={hiringTeam} onChange={setHiringTeam} />
          <FieldInput label="Company Name" value={companyName} onChange={setCompanyName} />
          <FieldTextarea label="Company Address" value={companyAddress} onChange={setCompanyAddress} rows={3} />
          <FieldInput label="Greeting" value={greeting} onChange={setGreeting} />
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Letter Body (From Gemini)</label>
              <span className="text-xs font-mono" style={{ color: wordCount >= WORD_LIMIT ? '#dc2626' : wordCount >= WORD_LIMIT * 0.9 ? '#f59e0b' : '#94a3b8' }}>
                {wordCount} / {WORD_LIMIT} words
              </span>
            </div>
            <textarea
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-y"
              value={letterBody}
              onChange={(e) => handleLetterBodyChange(e.target.value)}
              rows={14}
              style={{ borderColor: wordCount >= WORD_LIMIT ? '#fca5a5' : undefined }}
            />
          </div>

        </div>

        {/* Action Buttons — Pinned at bottom */}
        <div className="p-6 border-t border-slate-200 flex flex-col gap-3 sticky bottom-0 bg-white/95 backdrop-blur">
          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 w-full rounded-xl text-white px-6 py-3 text-sm font-bold shadow-lg transition-all hover:brightness-110 cursor-pointer"
            style={{ backgroundColor: '#ec5b13', boxShadow: '0 4px 24px -4px rgba(236,91,19,0.35)' }}
          >
            <span className="material-symbols-outlined text-xl">download</span>
            Download PDF
          </button>
          <button
            className="flex items-center justify-center gap-2 w-full rounded-xl px-6 py-3 text-sm font-bold border transition-all hover:bg-orange-50 cursor-pointer"
            style={{ color: '#ec5b13', borderColor: 'rgba(236,91,19,0.25)', backgroundColor: 'rgba(236,91,19,0.05)' }}
          >
            <span className="material-symbols-outlined text-xl">share</span>
            Share Profile
          </button>
        </div>
      </aside>

      {/* ═══ LIVE PREVIEW CANVAS ═══ */}
      <main className="flex-1 overflow-y-auto h-screen flex justify-center py-12 px-8">

        {/* A4 Document — grows freely with content, min-height = A4 */}
        <div
          id="preview-container"
          className="bg-[#f8f6f6] w-full max-w-[794px] self-start rounded-md border border-slate-300 text-slate-900"
          style={{ boxShadow: '0 12px 48px -8px rgba(0,0,0,0.12)', fontFamily: "'Public Sans', sans-serif", minHeight: '1123px' }}
        >
          <div className="px-14 py-12 flex flex-col justify-between" style={{ minHeight: '1123px' }}>

            {/* ── Header ── */}
            <header
              id="letter-header"
              className="flex flex-row items-center justify-between pb-8 mb-8 gap-6"
              style={{ borderBottom: '1px solid rgba(236,91,19,0.2)' }}
            >
              <div className="flex items-center gap-5">
                <div className="p-[3px] rounded-full border-2" style={{ backgroundColor: 'rgba(236,91,19,0.1)', borderColor: '#ec5b13' }}>
                  <img
                    id="avatar-img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuChIusTY38EA6WUwEYhYRkAe9mj36Ruo5ngr1mlh_24htc0JKGfi5y4jWZR7JNNSJMbI3bzIoORH-8oU4aZKqpaZxFW26E_IF5OTlMid02BYDWjvySZph0xYf4wpl379nk_RIvQddRGvlSYrA4heJZQOYQSmHJ_XKkygxatyGt09BqnXqf1wyUuONYNr1zeetRf2eOYtwvlxVqdAQQTaF3oG-xuRc1E1A0QxcJ5DDpaE-04_Cr8Vqg9DnvJegcQv3B2O_zxLw1iypNR"
                    alt="Avatar"
                    style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900" style={{ fontSize: '1.625rem', fontFamily: "'Public Sans', sans-serif" }}>
                    César Millán
                  </h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm uppercase tracking-wider font-semibold" style={{ color: '#ec5b13', fontFamily: 'monospace' }}>
                      Software Engineer
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                    <span className="text-xs text-slate-500" style={{ fontFamily: 'monospace' }}>AVAILABLE</span>
                  </div>
                </div>
              </div>
              <div id="contact-block" className="flex flex-col gap-1 text-slate-600" style={{ fontFamily: "'Courier New', Courier, monospace", fontSize: '11.5px' }}>
                <div className="flex items-center gap-2 justify-end">
                  <span>hola.cesarmillan@gmail.com</span>
                  <span className="material-symbols-outlined" style={{ color: '#ec5b13', fontSize: '16px' }}>mail</span>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <span>+52 (477) 732 2702</span>
                  <span className="material-symbols-outlined" style={{ color: '#ec5b13', fontSize: '16px' }}>call</span>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <span>linkedin.com/in/cesarmillan</span>
                  <span className="material-symbols-outlined" style={{ color: '#ec5b13', fontSize: '16px' }}>link</span>
                </div>
              </div>
            </header>

            {/* ── Address Block ── */}
            <div className="mb-6">
              <p className="uppercase font-bold tracking-widest mb-2" style={{ color: '#ec5b13', fontFamily: "'Public Sans', sans-serif", fontSize: '11px' }}>
                {formattedDate}
              </p>
              <div style={{ fontFamily: "'Public Sans', sans-serif", fontSize: '12px', lineHeight: '1.6', color: '#475569' }}>
                <p className="font-bold" style={{ color: '#0f172a', fontSize: '12px' }}>{hiringTeam}</p>
                <p>{companyName}</p>
                {companyAddress.split('\n').map((line, i) => <p key={i}>{line}</p>)}
              </div>
            </div>

            {/* ── Letter Body (grows — pushes closing to bottom) ── */}
            <div className="flex-1 mb-0">
              <h2 className="font-bold mb-5 text-slate-900" style={{ fontSize: '16px' }}>{greeting}</h2>
              <div className="flex flex-col text-slate-800" style={{ fontSize: '14px', lineHeight: '1.75', gap: '1rem' }}>
                {paragraphs}
              </div>
            </div>

            {/* ── Closing + Footer — anchored to bottom ── */}
            <div>
              <div className="pt-8">
                <p className="text-slate-500 italic mb-4" style={{ fontSize: '14px' }}>Sincerely,</p>
                <p className="font-bold tracking-tight text-slate-900" style={{ fontSize: '16px' }}>César Millán</p>
              </div>

              <footer
                className="mt-8 pt-5 flex justify-between items-center"
                style={{ borderTop: '1px solid #e2e8f0', fontSize: '10px', color: '#94a3b8', fontFamily: "'Courier New', Courier, monospace", textTransform: 'uppercase', letterSpacing: '0.2em' }}
              >
                <div>© {currentDate.getFullYear()}&nbsp;
                  <span style={{ letterSpacing: '0.2em' }}>César Millán // System-ID: CM-88-ALPHA</span>
                </div>
                <div className="flex gap-4">
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'rgba(236,91,19,0.4)' }}></span>
                    ENCRYPTED
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'rgba(236,91,19,0.4)' }}></span>
                    VERIFIED
                  </span>
                </div>
              </footer>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}

// ── Reusable Field components ──
function FieldInput({ label, value, onChange }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</label>
      <input
        type="text"
        className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

function FieldTextarea({ label, value, onChange, rows = 4 }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</label>
      <textarea
        className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-y"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
      />
    </div>
  )
}

export default App
