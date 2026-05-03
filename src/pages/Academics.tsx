import PageHeader from "../components/PageHeader";
import { departments } from "../data";

const schedule = [
  { time: "৪:৩০ - ৫:৩০", activity: "তাহাজ্জুদ ও ফজরের নামাজ" },
  { time: "৫:৩০ - ৭:০০", activity: "তেলাওয়াত ও সবক প্রস্তুতি" },
  { time: "৭:০০ - ৮:০০", activity: "নাশতা ও বিরতি" },
  { time: "৮:০০ - ১২:৩০", activity: "প্রথম শিফট ক্লাস" },
  { time: "১২:৩০ - ২:০০", activity: "জোহরের নামাজ ও দুপুরের খাবার" },
  { time: "২:০০ - ৪:৩০", activity: "দ্বিতীয় শিফট ক্লাস" },
  { time: "৪:৩০ - ৬:০০", activity: "আসর নামাজ ও খেলাধুলা" },
  { time: "৬:০০ - ৭:৩০", activity: "মাগরিব ও আমলিয়াত" },
  { time: "৭:৩০ - ৯:৩০", activity: "এশা, রাতের খাবার ও সবক মুতালা'আ" },
  { time: "৯:৩০ - ১০:৩০", activity: "বিশ্রাম" },
];

const examSystem = [
  { name: "সাপ্তাহিক পরীক্ষা", desc: "প্রতি বৃহস্পতিবার সবক ভিত্তিক মূল্যায়ন" },
  { name: "মাসিক পরীক্ষা", desc: "প্রতি মাসের শেষে অগ্রগতি যাচাই" },
  { name: "অর্ধবার্ষিক পরীক্ষা", desc: "জুন মাসে অনুষ্ঠিত মধ্যবর্তী পরীক্ষা" },
  { name: "বার্ষিক পরীক্ষা", desc: "ডিসেম্বর মাসে চূড়ান্ত মূল্যায়ন" },
  { name: "বোর্ড পরীক্ষা", desc: "বেফাক ও সরকারি বোর্ড পরীক্ষা" },
];

export default function Academics() {
  return (
    <div className="animate-fade-in-up">
      <PageHeader title="শিক্ষা কার্যক্রম" subtitle="আমাদের একাডেমিক বিভাগসমূহ ও পাঠ্যক্রম" />

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-emerald-900">বিভাগসমূহ</h2>
          <p className="text-gray-600 mt-2">আমাদের ৬টি বিশেষায়িত বিভাগ</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((d) => (
            <div key={d.title} className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition border-b-4 border-amber-500">
              <div className="text-5xl mb-4">{d.icon}</div>
              <h3 className="text-xl font-bold text-emerald-900 mb-2">{d.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{d.desc}</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-emerald-50 p-2 rounded text-center">
                  <div className="text-xs text-gray-500">মেয়াদ</div>
                  <div className="font-bold text-emerald-800">{d.duration}</div>
                </div>
                <div className="bg-amber-50 p-2 rounded text-center">
                  <div className="text-xs text-gray-500">বয়স</div>
                  <div className="font-bold text-amber-800">{d.age}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-amber-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-emerald-900 mb-3">দৈনিক রুটিন</h2>
          <p className="text-center text-gray-600 mb-10">আবাসিক ছাত্রদের দৈনন্দিন শিক্ষা ও ইবাদতের সময়সূচি</p>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-emerald-800 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">সময়</th>
                  <th className="px-6 py-4 text-left">কার্যক্রম</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((s, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-emerald-50/50" : "bg-white"}>
                    <td className="px-6 py-3 font-bold text-emerald-800">{s.time}</td>
                    <td className="px-6 py-3 text-gray-700">{s.activity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Exam System */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-emerald-900 mb-3">পরীক্ষা পদ্ধতি</h2>
        <p className="text-center text-gray-600 mb-10">নিয়মিত মূল্যায়নের মাধ্যমে ছাত্রদের অগ্রগতি নিশ্চিতকরণ</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {examSystem.map((e, i) => (
            <div key={i} className="text-center p-6 bg-white rounded-xl shadow border-t-4 border-emerald-600">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xl">
                {i + 1}
              </div>
              <h3 className="font-bold text-emerald-900 mb-2">{e.name}</h3>
              <p className="text-xs text-gray-600">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-16 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">পাঠ্যবিষয়সমূহ</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-emerald-800/50 p-6 rounded-xl border border-emerald-700">
              <h3 className="text-xl font-bold text-amber-300 mb-4">📖 দ্বীনি বিষয়সমূহ</h3>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {["কুরআন তিলাওয়াত", "তাজবিদ", "তাফসির", "হাদিস", "ফিকহ", "উসুলে ফিকহ", "আকাইদ", "সিরাত", "ইসলামি ইতিহাস", "আরবি সাহিত্য", "নাহু-সরফ", "মান্তিক"].map((s) => (
                  <li key={s} className="flex items-center gap-2"><span className="text-amber-400">▸</span>{s}</li>
                ))}
              </ul>
            </div>
            <div className="bg-emerald-800/50 p-6 rounded-xl border border-emerald-700">
              <h3 className="text-xl font-bold text-amber-300 mb-4">📚 সাধারণ বিষয়সমূহ</h3>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {["বাংলা", "ইংরেজি", "গণিত", "বিজ্ঞান", "সমাজ", "ভূগোল", "ইতিহাস", "কম্পিউটার", "শারীরিক শিক্ষা", "চারুকলা", "নৈতিক শিক্ষা", "জীবন দক্ষতা"].map((s) => (
                  <li key={s} className="flex items-center gap-2"><span className="text-amber-400">▸</span>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
