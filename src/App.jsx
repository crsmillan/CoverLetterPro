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

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date();
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  const formattedDate = currentDate.toLocaleDateString('en-GB', options).toUpperCase();

  // Format body text respecting line breaks for paragraphs
  const paragraphs = letterBody.split('\n\n').map((para, index) => (
    <p key={index} className="mb-6">{para}</p>
  ));

  return (
    <div className="flex min-h-screen bg-slate-200 w-full overflow-hidden font-display text-slate-900">

      {/* EDITOR SIDEBAR */}
      <aside id="editor-sidebar" className="w-[400px] bg-white border-r border-slate-300 shadow-xl flex flex-col h-screen overflow-y-auto shrink-0 z-10">
        <div className="p-6 border-b border-slate-200 sticky top-0 bg-white/90 backdrop-blur z-20">
          <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">edit_document</span>
            CoverLetterPro
          </h2>
          <p className="text-sm text-slate-500 mt-1">Fill the details to generate your letter.</p>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Hiring Team / Contact</label>
            <input
              type="text"
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              value={hiringTeam}
              onChange={(e) => setHiringTeam(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Company Name</label>
            <input
              type="text"
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Company Address</label>
            <textarea
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none h-20"
              value={companyAddress}
              onChange={(e) => setCompanyAddress(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Greeting</label>
            <input
              type="text"
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              value={greeting}
              onChange={(e) => setGreeting(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Letter Body (From Gemini)</label>
            <textarea
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-y min-h-[300px]"
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
            />
          </div>
        </div>
      </aside>

      {/* LIVE PREVIEW CANVAS */}
      <main className="flex-1 overflow-y-auto h-screen flex justify-center py-12 px-8 relative">

        {/* The PDF Document visual container */}
        <div id="preview-container" className="bg-background-light w-full max-w-[800px] min-h-[1056px] layout-preview rounded-md relative text-slate-900 border border-slate-300">

          <div className="w-full px-6 lg:px-10 py-12 h-full flex flex-col">
            <header className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-primary/20 pb-8 mb-10 gap-6">
              <div className="flex items-center gap-5">
                <div className="bg-primary/10 p-1 rounded-full border-2 border-primary">
                  <div
                    className="size-20 rounded-full bg-cover bg-center"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuChIusTY38EA6WUwEYhYRkAe9mj36Ruo5ngr1mlh_24htc0JKGfi5y4jWZR7JNNSJMbI3bzIoORH-8oU4aZKqpaZxFW26E_IF5OTlMid02BYDWjvySZph0xYf4wpl379nk_RIvQddRGvlSYrA4heJZQOYQSmHJ_XKkygxatyGt09BqnXqf1wyUuONYNr1zeetRf2eOYtwvlxVqdAQQTaF3oG-xuRc1E1A0QxcJ5DDpaE-04_Cr8Vqg9DnvJegcQv3B2O_zxLw1iypNR')" }}
                  ></div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900">Cesar Millan</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-primary font-mono text-sm uppercase tracking-wider font-semibold">Software Engineer</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                    <span className="text-xs text-slate-500 font-mono">AVAILABLE</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 text-sm text-slate-600 font-mono">
                <div className="flex items-center gap-2 justify-end">
                  <span>cesar.millan@email.com</span>
                  <span className="material-symbols-outlined text-primary text-lg">mail</span>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <span>+1 (555) 123-4567</span>
                  <span className="material-symbols-outlined text-primary text-lg">call</span>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <span>linkedin.com/in/cesarmillan</span>
                  <span className="material-symbols-outlined text-primary text-lg">link</span>
                </div>
              </div>
            </header>

            <div className="flex flex-col gap-8 flex-1">
              <div className="flex flex-col gap-1">
                <p className="text-primary font-mono text-xs uppercase font-bold tracking-widest mb-2">
                  <span style={{ fontSize: "0.75rem", letterSpacing: "0.1em" }}>{formattedDate}</span>
                </p>
                <div className="text-slate-600">
                  <p className="font-bold text-slate-900">{hiringTeam}</p>
                  <p>{companyName}</p>
                  {companyAddress.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                </div>
              </div>

              <div className="mt-4">
                <h2 className="text-xl font-bold mb-6">{greeting}</h2>
                <div className="space-y-6 text-slate-800 leading-relaxed text-lg">
                  {paragraphs}
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-primary/10">
                <p className="text-slate-600 italic">Sincerely,</p>
                <div className="mt-4">
                  <p className="text-2xl font-bold tracking-tight text-slate-900">Cesar Millan</p>
                  <div className="flex items-center gap-4 mt-4 no-print">
                    <button
                      onClick={handlePrint}
                      className="flex items-center justify-center rounded-xl bg-primary text-white px-6 py-2.5 text-sm font-bold shadow-lg shadow-primary/20 hover:brightness-110 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined mr-2">download</span>
                      Download PDF
                    </button>
                    <button className="flex items-center justify-center rounded-xl bg-primary/10 text-primary px-6 py-2.5 text-sm font-bold border border-primary/20 hover:bg-primary/20 transition-all cursor-pointer">
                      <span className="material-symbols-outlined mr-2">share</span>
                      Share Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <footer className="mt-auto pt-10 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-400 font-mono uppercase tracking-[0.2em]">
              <div>© {currentDate.getFullYear()}&nbsp;<span style={{ letterSpacing: "0.2em" }}>Cesar Millan // System-ID: CM-88-ALPHA</span></div>
              <div className="flex gap-4">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-primary/40"></span> ENCRYPTED</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-primary/40"></span> VERIFIED</span>
              </div>
            </footer>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
