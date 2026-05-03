import { stats, features, notices, departments } from "../data";

export default function Home({ setPage }: { setPage: (p: string) => void }) {
  return (
    <div className="animate-fade-in-up">
      {/* Hero */}
      <section className="relative islamic-pattern text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0L50 30L80 40L50 50L40 80L30 50L0 40L30 30Z' fill='%23ffffff' fill-opacity='0.4'/%3E%3C/svg%3E")`
        }}></div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32 text-center">
          <p className="font-arabic text-3xl md:text-5xl text-amber-300 mb-6">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ</p>
          <h1 className="text-3xl md:text-6xl font-bold mb-6 leading-tight">
            ইসলামি শিক্ষা ও আদর্শের <br />
            <span className="text-amber-300">আলোকবর্তিকা</span>
          </h1>
          <p className="text-lg md:text-xl text-emerald-100 max-w-3xl mx-auto mb-10 leading-relaxed">
            কুরআন-সুন্নাহর আলোকে আদর্শ মুসলিম প্রজন্ম গঠনে নিবেদিত ৪৭ বছরের ঐতিহ্যবাহী একটি অগ্রণী দ্বীনি শিক্ষা প্রতিষ্ঠান
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => setPage("admission")} className="px-8 py-3 bg-amber-500 text-emerald-950 font-bold rounded-lg hover:bg-amber-400 transition shadow-lg">
              ভর্তি আবেদন করুন →
            </button>
            <button onClick={() => setPage("about")} className="px-8 py-3 bg-white/10 backdrop-blur border-2 border-white/30 text-white font-bold rounded-lg hover:bg-white/20 transition">
              আরও জানুন
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 -mt-1">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center bg-gradient-to-br from-emerald-50 to-amber-50 p-6 rounded-xl border border-emerald-100">
              <div className="text-3xl md:text-5xl font-bold text-emerald-800 mb-2">{s.number}</div>
              <div className="text-sm md:text-base text-gray-700">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome / Principal Message */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-4 py-1 bg-amber-200 text-amber-900 rounded-full text-sm font-bold mb-4">প্রিন্সিপালের বাণী</span>
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-6">
              "জ্ঞানার্জন প্রত্যেক মুসলিম নর-নারীর উপর ফরজ"
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              মহান আল্লাহর অশেষ রহমত ও মেহেরবানীতে আজ আমাদের প্রতিষ্ঠানটি ৪৭ বছর ধরে দ্বীনি শিক্ষার আলো ছড়িয়ে আসছে। আমরা বিশ্বাস করি, ইসলামি শিক্ষার সাথে যুগোপযোগী জ্ঞানের সমন্বয় ঘটিয়েই গড়ে উঠবে আদর্শ মানুষ।
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              আমাদের প্রতিটি ছাত্র যেন কুরআন-সুন্নাহর জ্ঞানে পরিপূর্ণ হয়ে দেশ ও জাতির কল্যাণে নিজেকে নিয়োজিত করতে পারে — এটাই আমাদের প্রার্থনা।
            </p>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-700 flex items-center justify-center text-white text-2xl font-bold">
                আ
              </div>
              <div>
                <div className="font-bold text-emerald-900">মাওলানা মুহাম্মদ আব্দুর রহমান</div>
                <div className="text-sm text-gray-600">প্রিন্সিপাল (মুহতামিম)</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 p-8 shadow-2xl flex flex-col items-center justify-center text-center text-white">
              <div className="text-7xl mb-4">🕌</div>
              <p className="font-arabic text-3xl md:text-4xl text-amber-300 mb-4 leading-relaxed">
                وَقُلْ رَّبِّ زِدْنِيْ عِلْمًا
              </p>
              <p className="text-lg text-emerald-100">
                "হে আমার রব! আমার জ্ঞান বৃদ্ধি করে দিন"
              </p>
              <p className="text-sm text-emerald-200 mt-2">— সূরা ত্বহা: ১১৪</p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-amber-600 font-bold tracking-wider text-sm">আমাদের বিভাগসমূহ</span>
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mt-2">শিক্ষা কার্যক্রম</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto mt-4"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.slice(0, 6).map((d) => (
              <div key={d.title} className="bg-white p-6 rounded-xl shadow hover:shadow-xl border-t-4 border-emerald-700 hover:-translate-y-1 transition-all">
                <div className="text-5xl mb-3">{d.icon}</div>
                <h3 className="text-xl font-bold text-emerald-900 mb-2">{d.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{d.desc}</p>
                <div className="flex justify-between text-xs pt-3 border-t border-gray-100">
                  <span className="text-emerald-700">⏱️ {d.duration}</span>
                  <span className="text-amber-700">👥 {d.age}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-amber-400 font-bold tracking-wider text-sm">কেন আমরা?</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">আমাদের বৈশিষ্ট্যসমূহ</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto mt-4"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-emerald-800/50 p-6 rounded-xl backdrop-blur border border-emerald-700 hover:bg-emerald-800 transition">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-amber-300 mb-2">{f.title}</h3>
                <p className="text-sm text-emerald-100">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Notices */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-8 flex-wrap gap-4">
            <div>
              <span className="text-amber-600 font-bold tracking-wider text-sm">সর্বশেষ আপডেট</span>
              <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mt-2">নোটিশ ও ঘোষণা</h2>
            </div>
            <button onClick={() => setPage("notice")} className="px-5 py-2 border-2 border-emerald-700 text-emerald-700 rounded-lg hover:bg-emerald-700 hover:text-white transition font-medium">
              সকল নোটিশ →
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {notices.slice(0, 4).map((n) => (
              <div key={n.id} className="bg-white p-5 rounded-lg border-l-4 border-amber-500 shadow-sm hover:shadow-md transition flex gap-4">
                <div className="flex-shrink-0 text-center bg-emerald-50 px-3 py-2 rounded">
                  <div className="text-xs text-gray-500">{n.date.split(" ")[1]}</div>
                  <div className="text-2xl font-bold text-emerald-800">{n.date.split(" ")[0]}</div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-medium">{n.category}</span>
                    {n.urgent && <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded font-medium animate-pulse">জরুরি</span>}
                  </div>
                  <h3 className="font-bold text-gray-800 hover:text-emerald-700 cursor-pointer">{n.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{n.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 islamic-pattern text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="font-arabic text-3xl text-amber-300 mb-4">طَلَبُ الْعِلْمِ فَرِيْضَةٌ عَلٰى كُلِّ مُسْلِمٍ</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">আজই আপনার সন্তানকে ভর্তি করান</h2>
          <p className="text-emerald-100 mb-8">২০২৬ শিক্ষাবর্ষের ভর্তি কার্যক্রম চলছে। আবেদনের শেষ তারিখ ২৮ ফেব্রুয়ারি, ২০২৬।</p>
          <button onClick={() => setPage("admission")} className="px-8 py-4 bg-amber-500 text-emerald-950 font-bold rounded-lg hover:bg-amber-400 transition shadow-2xl text-lg">
            ✦ ভর্তির বিস্তারিত দেখুন ✦
          </button>
        </div>
      </section>
    </div>
  );
}
