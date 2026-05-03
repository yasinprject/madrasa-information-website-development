import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { notices } from "../data";

const allNotices = [
  ...notices,
  { id: 7, title: "তারাবিহ নামাজের সময়সূচি প্রকাশ", date: "১৫ ডিসেম্বর, ২০২৫", category: "অনুষ্ঠান", urgent: false },
  { id: 8, title: "মাদরাসার প্রবেশ পরীক্ষার সিলেবাস প্রকাশ", date: "১০ ডিসেম্বর, ২০২৫", category: "ভর্তি", urgent: false },
  { id: 9, title: "শীতকালীন ছুটির ঘোষণা — ২০ থেকে ৩০ ডিসেম্বর", date: "০১ ডিসেম্বর, ২০২৫", category: "ছুটি", urgent: false },
  { id: 10, title: "অর্ধবার্ষিক পরীক্ষার ফলাফল প্রকাশিত", date: "২৫ নভেম্বর, ২০২৫", category: "ফলাফল", urgent: false },
  { id: 11, title: "আন্তর্জাতিক ইসলামি সেমিনার — ১৫ নভেম্বর", date: "১০ নভেম্বর, ২০২৫", category: "অনুষ্ঠান", urgent: false },
  { id: 12, title: "নতুন শিক্ষক নিয়োগ বিজ্ঞপ্তি", date: "০১ নভেম্বর, ২০২৫", category: "নিয়োগ", urgent: false },
];

const categories = ["সকল", "ভর্তি", "পরীক্ষা", "ছুটি", "সভা", "অনুষ্ঠান", "ফলাফল", "নিয়োগ"];

export default function Notice() {
  const [filter, setFilter] = useState("সকল");
  const filtered = filter === "সকল" ? allNotices : allNotices.filter((n) => n.category === filter);

  return (
    <div className="animate-fade-in-up">
      <PageHeader title="নোটিশ ও ঘোষণা" subtitle="সাম্প্রতিক সকল গুরুত্বপূর্ণ তথ্য" />

      <section className="py-12 max-w-7xl mx-auto px-4">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                filter === c
                  ? "bg-emerald-700 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-emerald-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Notices list */}
        <div className="space-y-4">
          {filtered.map((n) => (
            <div key={n.id} className="bg-white p-5 md:p-6 rounded-xl shadow hover:shadow-lg transition border-l-4 border-amber-500 flex gap-5 items-start">
              <div className="flex-shrink-0 text-center bg-gradient-to-br from-emerald-700 to-emerald-900 text-white px-4 py-3 rounded-lg w-20">
                <div className="text-2xl font-bold">{n.date.split(" ")[0]}</div>
                <div className="text-xs">{n.date.split(" ")[1].replace(",", "")}</div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-medium">{n.category}</span>
                  {n.urgent && <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded font-bold animate-pulse">🔴 জরুরি</span>}
                  <span className="text-xs text-gray-500 ml-auto">{n.date}</span>
                </div>
                <h3 className="font-bold text-lg text-emerald-900 hover:text-amber-700 cursor-pointer mb-2">{n.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  বিস্তারিত জানতে নোটিশটি ডাউনলোড করুন অথবা প্রতিষ্ঠানের অফিসে যোগাযোগ করুন। প্রয়োজনীয় তথ্যের জন্য নোটিশ বোর্ড নিয়মিত ভিজিট করুন।
                </p>
                <div className="flex gap-2 mt-3">
                  <button className="text-xs px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200">📄 বিস্তারিত</button>
                  <button className="text-xs px-3 py-1.5 bg-amber-100 text-amber-700 rounded hover:bg-amber-200">⬇️ ডাউনলোড</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">কোনো নোটিশ পাওয়া যায়নি</div>
        )}
      </section>
    </div>
  );
}
