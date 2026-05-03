import PageHeader from "../components/PageHeader";
import { madrasaInfo } from "../data";

export default function About() {
  return (
    <div className="animate-fade-in-up">
      <PageHeader title="পরিচিতি" subtitle="আমাদের ইতিহাস, লক্ষ্য ও আদর্শ" />

      <section className="py-16 max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-emerald-900 mb-4 flex items-center gap-3">
              <span className="w-1 h-8 bg-amber-500"></span>
              প্রতিষ্ঠানের ইতিহাস
            </h2>
            <p className="text-gray-700 leading-loose mb-4">
              {madrasaInfo.name} ১৯৭৮ সালে কতিপয় দ্বীনদার ও দূরদর্শী আলেমে দ্বীনের উদ্যোগে প্রতিষ্ঠিত হয়। প্রাথমিকভাবে মাত্র ২৩ জন ছাত্র ও ৩ জন শিক্ষক নিয়ে যাত্রা শুরু হলেও, আল্লাহর অশেষ রহমতে আজ এটি দেশের অন্যতম বৃহৎ ও স্বনামধন্য দ্বীনি শিক্ষা প্রতিষ্ঠানে পরিণত হয়েছে।
            </p>
            <p className="text-gray-700 leading-loose mb-4">
              বিগত ৪৭ বছরের পথচলায় এই প্রতিষ্ঠান থেকে ১৫,০০০-এর অধিক কৃতী ছাত্র দ্বীনি জ্ঞান অর্জন করে দেশ ও বিদেশে দ্বীনের খেদমতে নিয়োজিত আছেন। তাদের অনেকেই আজ স্বনামধন্য আলেম, মুফতি, লেখক, গবেষক ও শিক্ষাবিদ হিসেবে প্রতিষ্ঠিত।
            </p>
            <p className="text-gray-700 leading-loose">
              আমাদের শিক্ষাব্যবস্থা প্রাচীন দারুল উলূম দেওবন্দের ঐতিহ্য অনুসরণ করে গড়ে উঠেছে এবং একই সাথে যুগের চাহিদা অনুযায়ী আধুনিক জ্ঞান-বিজ্ঞানের সমন্বয় ঘটানো হয়েছে।
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 text-white p-6 rounded-xl">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-xl font-bold mb-3 text-amber-300">আমাদের লক্ষ্য</h3>
              <p className="text-emerald-50 leading-relaxed text-sm">
                কুরআন ও সুন্নাহর আলোকে এমন আদর্শ মুসলিম প্রজন্ম গড়ে তোলা, যারা ইসলামি জ্ঞান ও আধুনিক শিক্ষায় সমৃদ্ধ হয়ে দেশ ও জাতির কল্যাণে নিবেদিত হবেন।
              </p>
            </div>
            <div className="bg-gradient-to-br from-amber-600 to-amber-800 text-white p-6 rounded-xl">
              <div className="text-4xl mb-3">👁️</div>
              <h3 className="text-xl font-bold mb-3 text-emerald-100">আমাদের ভিশন</h3>
              <p className="text-amber-50 leading-relaxed text-sm">
                দক্ষিণ এশিয়ার অন্যতম শ্রেষ্ঠ ইসলামি শিক্ষা প্রতিষ্ঠান হিসেবে আত্মপ্রকাশ করা এবং বিশ্বমানের আলেম ও গবেষক তৈরি করা।
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-emerald-900 mb-4 flex items-center gap-3">
              <span className="w-1 h-8 bg-amber-500"></span>
              আমাদের মৌলিক নীতিমালা
            </h2>
            <ul className="space-y-3">
              {[
                "কুরআন ও সুন্নাহর শিক্ষাকে সর্বোচ্চ প্রাধান্য প্রদান",
                "আহলে সুন্নাত ওয়াল জামাআতের আকীদা অনুসরণ",
                "ইসলামি ও আধুনিক শিক্ষার সুষম সমন্বয় সাধন",
                "নৈতিক চরিত্র ও আদর্শ গঠনে বিশেষ গুরুত্বারোপ",
                "সকল ফিতনা-ফাসাদ থেকে ছাত্রদের রক্ষা করা",
                "যুগোপযোগী জ্ঞান-বিজ্ঞানের প্রতি যত্নশীলতা",
              ].map((p, i) => (
                <li key={i} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm border-l-4 border-emerald-600">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow border-t-4 border-emerald-700">
            <h3 className="font-bold text-emerald-900 mb-4 text-lg">এক নজরে</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b pb-2"><span className="text-gray-600">প্রতিষ্ঠাকাল:</span><span className="font-bold">১৯৭৮</span></li>
              <li className="flex justify-between border-b pb-2"><span className="text-gray-600">EIIN নম্বর:</span><span className="font-bold">{madrasaInfo.eiin}</span></li>
              <li className="flex justify-between border-b pb-2"><span className="text-gray-600">প্রতিষ্ঠান কোড:</span><span className="font-bold">{madrasaInfo.code}</span></li>
              <li className="flex justify-between border-b pb-2"><span className="text-gray-600">শিক্ষার্থী:</span><span className="font-bold">২,৫০০+</span></li>
              <li className="flex justify-between border-b pb-2"><span className="text-gray-600">শিক্ষক:</span><span className="font-bold">১২০+</span></li>
              <li className="flex justify-between border-b pb-2"><span className="text-gray-600">বিভাগ:</span><span className="font-bold">৬টি</span></li>
              <li className="flex justify-between"><span className="text-gray-600">আবাসিক ব্যবস্থা:</span><span className="font-bold text-emerald-700">আছে</span></li>
            </ul>
          </div>

          <div className="bg-emerald-900 text-white p-6 rounded-xl">
            <h3 className="font-bold text-amber-300 mb-3">📜 স্বীকৃতি</h3>
            <ul className="space-y-2 text-sm text-emerald-100">
              <li>✓ বাংলাদেশ মাদরাসা শিক্ষা বোর্ড অনুমোদিত</li>
              <li>✓ বেফাকুল মাদারিসিল আরাবিয়া অন্তর্ভুক্ত</li>
              <li>✓ হাইআতুল উলয়া অনুমোদিত</li>
              <li>✓ ইসলামিক ফাউন্ডেশন স্বীকৃত</li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-6 rounded-xl">
            <h3 className="font-bold text-amber-900 mb-3">🏆 অর্জনসমূহ</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• ২০২৩ সালে শ্রেষ্ঠ মাদরাসা পুরস্কার</li>
              <li>• বেফাক বোর্ডে ১০ বার মেধা তালিকা</li>
              <li>• ৫০+ হিফজ প্রতিযোগিতায় জাতীয় পুরস্কার</li>
              <li>• আন্তর্জাতিক ক্বিরাত প্রতিযোগিতায় অংশগ্রহণ</li>
            </ul>
          </div>
        </aside>
      </section>

      {/* History timeline */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-amber-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-emerald-900 mb-12">আমাদের পথচলা</h2>
          <div className="space-y-6">
            {[
              { year: "১৯৭৮", event: "মাদরাসা প্রতিষ্ঠা — ২৩ জন ছাত্র ও ৩ জন শিক্ষক নিয়ে যাত্রা শুরু" },
              { year: "১৯৮৫", event: "নিজস্ব ভবন নির্মাণ এবং হিফজ বিভাগ চালু" },
              { year: "১৯৯২", event: "দাওরায়ে হাদিস বিভাগের সূচনা ও বেফাক অন্তর্ভুক্তি" },
              { year: "২০০৩", event: "ইফতা বিভাগ ও মহিলা শাখা প্রতিষ্ঠা" },
              { year: "২০১৫", event: "আধুনিক কম্পিউটার ল্যাব ও ডিজিটাল লাইব্রেরি স্থাপন" },
              { year: "২০২৩", event: "শ্রেষ্ঠ মাদরাসা হিসেবে জাতীয় পুরস্কার অর্জন" },
            ].map((t) => (
              <div key={t.year} className="flex gap-6 bg-white p-5 rounded-xl shadow">
                <div className="w-20 text-center">
                  <div className="text-2xl font-bold text-amber-600">{t.year}</div>
                </div>
                <div className="flex-1 border-l-2 border-emerald-300 pl-5 flex items-center">
                  <p className="text-gray-700">{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
