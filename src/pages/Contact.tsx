import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { madrasaInfo } from "../data";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="animate-fade-in-up">
      <PageHeader title="যোগাযোগ" subtitle="আমাদের সাথে সরাসরি যোগাযোগ করুন" />

      <section className="py-16 max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-6">
        {[
          { icon: "📍", title: "ঠিকানা", info: madrasaInfo.address, color: "bg-emerald-700" },
          { icon: "📞", title: "ফোন / মোবাইল", info: `${madrasaInfo.phone}\n${madrasaInfo.mobile}`, color: "bg-amber-600" },
          { icon: "✉️", title: "ইমেইল", info: `${madrasaInfo.email}\n${madrasaInfo.website}`, color: "bg-emerald-800" },
        ].map((c) => (
          <div key={c.title} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition">
            <div className={`${c.color} p-6 text-white text-center`}>
              <div className="text-5xl mb-2">{c.icon}</div>
              <h3 className="text-xl font-bold">{c.title}</h3>
            </div>
            <div className="p-6 text-center text-gray-700 whitespace-pre-line">{c.info}</div>
          </div>
        ))}
      </section>

      <section className="py-16 bg-gradient-to-br from-emerald-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-emerald-900 mb-2">আমাদের বার্তা পাঠান</h2>
            <p className="text-gray-600 text-sm mb-6">আপনার যেকোনো জিজ্ঞাসা বা পরামর্শ আমাদের জানান</p>

            {sent ? (
              <div className="bg-emerald-50 border-2 border-emerald-500 rounded-xl p-8 text-center">
                <div className="text-5xl mb-3">✅</div>
                <h3 className="text-xl font-bold text-emerald-900 mb-2">বার্তা পাঠানো হয়েছে!</h3>
                <p className="text-gray-700">আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।</p>
                <button onClick={() => setSent(false)} className="mt-4 px-5 py-2 bg-emerald-700 text-white rounded-lg">আবার পাঠান</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="আপনার নাম *" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
                  <input required type="tel" placeholder="মোবাইল নম্বর *" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
                </div>
                <input type="email" placeholder="ইমেইল" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
                <input required placeholder="বিষয় *" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none" />
                <textarea required rows={5} placeholder="আপনার বার্তা *" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none"></textarea>
                <button type="submit" className="w-full py-3 bg-gradient-to-r from-emerald-700 to-emerald-900 text-white font-bold rounded-lg hover:shadow-lg transition">
                  ✉️ বার্তা পাঠান
                </button>
              </form>
            )}
          </div>

          {/* Map */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-emerald-700 to-emerald-950 flex items-center justify-center text-white relative">
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
                  backgroundSize: "30px 30px"
                }}></div>
                <div className="relative text-center">
                  <div className="text-6xl mb-3 animate-bounce">📍</div>
                  <h3 className="text-xl font-bold text-amber-300">আমাদের অবস্থান</h3>
                  <p className="text-emerald-100 text-sm mt-2 max-w-xs mx-auto">{madrasaInfo.address}</p>
                </div>
              </div>
              <div className="p-4 bg-white">
                <button className="w-full py-2 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800">
                  🗺️ Google Maps এ দেখুন
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="font-bold text-emerald-900 mb-4 text-lg">⏰ অফিস সময়সূচি</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between border-b pb-2"><span className="text-gray-600">শনিবার - বুধবার:</span><span className="font-bold">সকাল ৮টা - রাত ৯টা</span></li>
                <li className="flex justify-between border-b pb-2"><span className="text-gray-600">বৃহস্পতিবার:</span><span className="font-bold">সকাল ৮টা - দুপুর ১২টা</span></li>
                <li className="flex justify-between"><span className="text-gray-600">শুক্রবার:</span><span className="font-bold text-red-600">সাপ্তাহিক ছুটি</span></li>
              </ul>
              <div className="mt-4 p-3 bg-amber-50 rounded text-xs text-amber-900">
                <strong>📞 জরুরি যোগাযোগ:</strong> ২৪ ঘণ্টা — {madrasaInfo.mobile}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
