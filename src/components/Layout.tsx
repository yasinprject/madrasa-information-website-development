import { useState } from "react";
import { madrasaInfo } from "../data";

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  setPage: (p: string) => void;
}

const navItems = [
  { id: "home", label: "হোম" },
  { id: "about", label: "পরিচিতি" },
  { id: "academics", label: "শিক্ষা কার্যক্রম" },
  { id: "admission", label: "ভর্তি তথ্য" },
  { id: "faculty", label: "শিক্ষকমণ্ডলী" },
  { id: "notice", label: "নোটিশ" },
  { id: "gallery", label: "গ্যালারি" },
  { id: "contact", label: "যোগাযোগ" },
];

export default function Layout({ children, currentPage, setPage }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: string) => {
    setPage(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="bg-emerald-950 text-emerald-50 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="flex items-center gap-1">📞 {madrasaInfo.mobile}</span>
            <span className="hidden sm:flex items-center gap-1">✉️ {madrasaInfo.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline">EIIN: {madrasaInfo.eiin}</span>
            <span className="text-amber-300 font-arabic text-base">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <button onClick={() => handleNav("home")} className="flex items-center gap-3 text-left">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-700 to-emerald-900 flex items-center justify-center shadow-lg flex-shrink-0">
              <span className="text-3xl">🕌</span>
            </div>
            <div>
              <h1 className="text-base sm:text-xl font-bold text-emerald-900 leading-tight">{madrasaInfo.name}</h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-tight">{madrasaInfo.tagline}</p>
            </div>
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-emerald-900"
            aria-label="Menu"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className={`${menuOpen ? "block" : "hidden"} lg:block bg-emerald-800 text-white`}>
          <div className="max-w-7xl mx-auto px-4">
            <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNav(item.id)}
                    className={`block w-full text-left px-4 py-3 text-sm font-medium transition-all border-b border-emerald-700 lg:border-b-0 hover:bg-emerald-700 ${
                      currentPage === item.id
                        ? "bg-amber-500 text-emerald-950 lg:bg-emerald-900"
                        : ""
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="lg:ml-auto">
                <button
                  onClick={() => handleNav("admission")}
                  className="block w-full lg:w-auto text-left lg:text-center px-5 py-3 lg:my-1 text-sm font-bold bg-amber-500 text-emerald-950 hover:bg-amber-400 lg:rounded-md transition"
                >
                  ✦ অনলাইন ভর্তি ✦
                </button>
              </li>
            </ul>
          </div>
        </nav>

        {/* Marquee */}
        <div className="bg-amber-50 border-y border-amber-200 overflow-hidden">
          <div className="flex items-center">
            <span className="bg-emerald-800 text-white px-4 py-2 text-sm font-bold flex-shrink-0">📢 সর্বশেষ</span>
            <div className="overflow-hidden flex-1">
              <div className="animate-marquee whitespace-nowrap py-2 text-sm text-emerald-900">
                🌟 ২০২৬ শিক্ষাবর্ষের ভর্তি কার্যক্রম শুরু — আবেদনের শেষ তারিখ ২৮ ফেব্রুয়ারি &nbsp; • &nbsp;
                📚 বার্ষিক পরীক্ষা শুরু ১৫ মার্চ ২০২৬ থেকে &nbsp; • &nbsp;
                🎉 হিফজ বিভাগের সবিনা মাহফিল ০৫ এপ্রিল &nbsp; • &nbsp;
                🤝 অভিভাবক সমাবেশ ২৫ জানুয়ারি, সকাল ৯টা থেকে
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center">
                <span className="text-2xl">🕌</span>
              </div>
              <h3 className="font-bold text-amber-300">{madrasaInfo.name}</h3>
            </div>
            <p className="text-sm leading-relaxed text-emerald-200">
              {madrasaInfo.established} সাল থেকে ইসলামি শিক্ষা ও আদর্শ প্রসারে নিবেদিত একটি ঐতিহ্যবাহী দ্বীনি শিক্ষা প্রতিষ্ঠান।
            </p>
            <p className="font-arabic text-amber-300 text-lg mt-4">
              اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِىْ خَلَقَ
            </p>
          </div>

          <div>
            <h4 className="font-bold text-amber-300 mb-4 border-b border-emerald-800 pb-2">দ্রুত লিঙ্ক</h4>
            <ul className="space-y-2 text-sm">
              {navItems.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <button onClick={() => handleNav(item.id)} className="hover:text-amber-300 transition">
                    › {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-amber-300 mb-4 border-b border-emerald-800 pb-2">যোগাযোগ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2"><span>📍</span><span>{madrasaInfo.address}</span></li>
              <li className="flex gap-2"><span>📞</span><span>{madrasaInfo.phone}</span></li>
              <li className="flex gap-2"><span>📱</span><span>{madrasaInfo.mobile}</span></li>
              <li className="flex gap-2"><span>✉️</span><span>{madrasaInfo.email}</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-amber-300 mb-4 border-b border-emerald-800 pb-2">আমাদের অনুসরণ করুন</h4>
            <div className="flex gap-3">
              {["f", "▶", "📷", "in", "🐦"].map((s, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-emerald-800 hover:bg-amber-500 hover:text-emerald-950 flex items-center justify-center transition font-bold">
                  {s}
                </a>
              ))}
            </div>
            <h4 className="font-bold text-amber-300 mt-6 mb-3">নিউজলেটার</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="আপনার ইমেইল"
                className="flex-1 px-3 py-2 text-sm rounded-l bg-emerald-900 border border-emerald-700 text-white focus:outline-none focus:border-amber-400"
              />
              <button className="px-4 bg-amber-500 text-emerald-950 font-bold rounded-r hover:bg-amber-400">
                ➤
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-800">
          <div className="max-w-7xl mx-auto px-4 py-4 text-center text-sm text-emerald-300">
            © ২০২৬ {madrasaInfo.name} | সকল স্বত্ব সংরক্ষিত | EIIN: {madrasaInfo.eiin}
          </div>
        </div>
      </footer>
    </div>
  );
}
