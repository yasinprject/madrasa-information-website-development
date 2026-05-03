import PageHeader from "../components/PageHeader";
import { faculty } from "../data";

export default function Faculty() {
  const colors = [
    "from-emerald-600 to-emerald-800",
    "from-amber-600 to-amber-800",
    "from-blue-600 to-blue-800",
    "from-rose-600 to-rose-800",
    "from-purple-600 to-purple-800",
    "from-teal-600 to-teal-800",
  ];

  return (
    <div className="animate-fade-in-up">
      <PageHeader title="শিক্ষকমণ্ডলী" subtitle="আমাদের অভিজ্ঞ ও যোগ্য শিক্ষকবৃন্দ" />

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
            আমাদের প্রতিষ্ঠানে দেশের শীর্ষস্থানীয় দ্বীনি শিক্ষা প্রতিষ্ঠান থেকে শিক্ষাপ্রাপ্ত ১২০+ অভিজ্ঞ শিক্ষক নিয়োজিত রয়েছেন, যারা দীর্ঘ অভিজ্ঞতা ও দক্ষতার সাথে ছাত্রদের জ্ঞান বিতরণে নিবেদিত।
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculty.map((f, i) => (
            <div key={f.name} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className={`h-32 bg-gradient-to-br ${colors[i % colors.length]} relative`}>
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-white p-1 shadow-xl">
                  <div className={`w-full h-full rounded-full bg-gradient-to-br ${colors[i % colors.length]} flex items-center justify-center text-white text-3xl font-bold`}>
                    {f.name.charAt(0)}
                  </div>
                </div>
              </div>
              <div className="pt-16 pb-6 px-5 text-center">
                <h3 className="font-bold text-emerald-900 text-lg">{f.name}</h3>
                <p className="text-amber-700 font-medium text-sm mt-1">{f.role}</p>
                <div className="my-4 border-t border-gray-100"></div>
                <p className="text-xs text-gray-600 mb-2">🎓 {f.qualification}</p>
                <p className="text-xs text-gray-600">⏰ অভিজ্ঞতা: {f.exp}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Faculty Stats */}
      <section className="py-16 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">শিক্ষক পরিসংখ্যান</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "১২০+", label: "মোট শিক্ষক" },
              { num: "৪৫+", label: "মুফতি ও মুহাদ্দিস" },
              { num: "৩৫+", label: "হাফিজ ও ক্বারী" },
              { num: "৪০+", label: "বিষয়ভিত্তিক বিশেষজ্ঞ" },
            ].map((s) => (
              <div key={s.label} className="bg-emerald-800/50 p-6 rounded-xl backdrop-blur border border-emerald-700">
                <div className="text-4xl font-bold text-amber-300 mb-2">{s.num}</div>
                <div className="text-sm text-emerald-100">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Committee */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-emerald-900 mb-10">পরিচালনা পর্ষদ</h2>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-emerald-800 text-white">
              <tr>
                <th className="px-6 py-4 text-left">নাম</th>
                <th className="px-6 py-4 text-left">পদবী</th>
                <th className="px-6 py-4 text-left hidden md:table-cell">পেশা</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "আলহাজ্জ্ব মুহাম্মদ ইব্রাহীম", role: "সভাপতি", profession: "ব্যবসায়ী" },
                { name: "ডা. আব্দুল কাদের", role: "সহ-সভাপতি", profession: "চিকিৎসক" },
                { name: "মাওলানা মুহাম্মদ আব্দুর রহমান", role: "সাধারণ সম্পাদক / মুহতামিম", profession: "শিক্ষাবিদ" },
                { name: "জনাব ফজলুর রহমান", role: "কোষাধ্যক্ষ", profession: "ব্যাংকার" },
                { name: "ইঞ্জিনিয়ার শাহাদাত হোসেন", role: "সদস্য", profession: "প্রকৌশলী" },
                { name: "ব্যারিস্টার আবু সাঈদ", role: "সদস্য", profession: "আইনজীবী" },
                { name: "মাওলানা শফিকুর রহমান", role: "সদস্য", profession: "আলেম" },
              ].map((m, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-emerald-50/30" : "bg-white"}>
                  <td className="px-6 py-3 font-medium text-emerald-900">{m.name}</td>
                  <td className="px-6 py-3 text-amber-700">{m.role}</td>
                  <td className="px-6 py-3 text-gray-600 hidden md:table-cell">{m.profession}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
