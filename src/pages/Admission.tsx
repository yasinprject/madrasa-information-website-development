import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { admissionRequirements } from "../data";

export default function Admission() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="animate-fade-in-up">
      <PageHeader title="ভর্তি তথ্য" subtitle="২০২৬ শিক্ষাবর্ষের ভর্তি বিজ্ঞপ্তি" />

      {/* Notice Banner */}
      <section className="bg-amber-50 border-y-4 border-amber-500 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-amber-900 font-bold text-lg">
            🎉 ২০২৬ শিক্ষাবর্ষের ভর্তি কার্যক্রম চলছে — আবেদনের শেষ তারিখ: <span className="text-red-600">২৮ ফেব্রুয়ারি, ২০২৬</span>
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-emerald-900 mb-10">ভর্তি প্রক্রিয়া</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { num: "১", title: "অনলাইন আবেদন", desc: "নিচের ফর্ম পূরণ করে অনলাইনে আবেদন জমা দিন" },
            { num: "২", title: "ফি প্রদান", desc: "আবেদন ফি ৫০০ টাকা পরিশোধ করুন" },
            { num: "৩", title: "পরীক্ষা", desc: "মৌখিক ও লিখিত পরীক্ষায় অংশগ্রহণ করুন" },
            { num: "৪", title: "ভর্তি নিশ্চিতকরণ", desc: "নির্বাচিত হলে ভর্তি ফি জমা দিয়ে ভর্তি সম্পন্ন করুন" },
          ].map((s) => (
            <div key={s.num} className="bg-white p-6 rounded-xl shadow text-center relative">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-700 to-emerald-900 text-white flex items-center justify-center text-2xl font-bold mb-4">
                {s.num}
              </div>
              <h3 className="font-bold text-emerald-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fees & Requirements */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-emerald-800 text-white p-5">
              <h3 className="text-xl font-bold">💰 ভর্তি ও মাসিক ফি</h3>
            </div>
            <table className="w-full">
              <thead className="bg-emerald-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm">বিভাগ</th>
                  <th className="px-4 py-3 text-center text-sm">ভর্তি ফি</th>
                  <th className="px-4 py-3 text-center text-sm">মাসিক বেতন</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { d: "নুরানী বিভাগ", a: "২,০০০", m: "৫০০" },
                  { d: "হিফজ বিভাগ", a: "৩,৫০০", m: "৮০০" },
                  { d: "কিতাব বিভাগ", a: "৪,০০০", m: "১,০০০" },
                  { d: "ইফতা বিভাগ", a: "৫,০০০", m: "১,২০০" },
                  { d: "জেনারেল বিভাগ", a: "৩,০০০", m: "৭০০" },
                  { d: "আবাসিক চার্জ (অতিরিক্ত)", a: "১,৫০০", m: "৩,০০০" },
                ].map((f, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-emerald-50/30"}>
                    <td className="px-4 py-3 font-medium">{f.d}</td>
                    <td className="px-4 py-3 text-center">৳ {f.a}</td>
                    <td className="px-4 py-3 text-center">৳ {f.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 bg-amber-50 text-xs text-amber-900 border-t">
              <strong>📌 দ্রষ্টব্য:</strong> এতিম ও দরিদ্র মেধাবী ছাত্রদের জন্য বিশেষ বৃত্তির ব্যবস্থা রয়েছে।
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
              📋 প্রয়োজনীয় কাগজপত্র
            </h3>
            <ul className="space-y-3">
              {admissionRequirements.map((r, i) => (
                <li key={i} className="flex items-start gap-3 p-2 hover:bg-emerald-50 rounded">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-gray-700 text-sm">{r}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-emerald-900 text-white rounded-lg">
              <h4 className="font-bold text-amber-300 mb-2">⏰ গুরুত্বপূর্ণ তারিখ</h4>
              <ul className="text-sm space-y-1">
                <li>• আবেদন শুরু: <strong>১৫ জানুয়ারি, ২০২৬</strong></li>
                <li>• আবেদন শেষ: <strong>২৮ ফেব্রুয়ারি, ২০২৬</strong></li>
                <li>• পরীক্ষা: <strong>০৫ মার্চ, ২০২৬</strong></li>
                <li>• ফলাফল: <strong>১০ মার্চ, ২০২৬</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-emerald-900 mb-3">অনলাইন আবেদন ফর্ম</h2>
        <p className="text-center text-gray-600 mb-10">নিচের ফর্মটি সঠিকভাবে পূরণ করে জমা দিন</p>

        {submitted ? (
          <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-10 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="text-2xl font-bold text-emerald-900 mb-2">আবেদন সফলভাবে জমা হয়েছে!</h3>
            <p className="text-gray-700 mb-6">আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। ইনশাআল্লাহ।</p>
            <button onClick={() => setSubmitted(false)} className="px-6 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800">
              নতুন আবেদন
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-5"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">ছাত্রের পূর্ণ নাম *</label>
                <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">পিতার নাম *</label>
                <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">মাতার নাম *</label>
                <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">জন্ম তারিখ *</label>
                <input required type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">বিভাগ নির্বাচন *</label>
                <select required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none">
                  <option value="">-- নির্বাচন করুন --</option>
                  <option>নুরানী বিভাগ</option>
                  <option>হিফজ বিভাগ</option>
                  <option>কিতাব বিভাগ</option>
                  <option>ইফতা বিভাগ</option>
                  <option>জেনারেল বিভাগ</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">আবাসিক / অনাবাসিক *</label>
                <select required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none">
                  <option value="">-- নির্বাচন করুন --</option>
                  <option>আবাসিক</option>
                  <option>অনাবাসিক</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">মোবাইল নম্বর *</label>
                <input required type="tel" placeholder="০১৭xxxxxxxx" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">ইমেইল</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">বর্তমান ঠিকানা *</label>
              <textarea required rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none"></textarea>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">পূর্ববর্তী শিক্ষা / মন্তব্য</label>
              <textarea rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none"></textarea>
            </div>
            <button type="submit" className="w-full py-3 bg-gradient-to-r from-emerald-700 to-emerald-900 text-white font-bold rounded-lg hover:from-emerald-800 hover:to-emerald-950 transition shadow-lg">
              ✦ আবেদন জমা দিন ✦
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
