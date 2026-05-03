import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { galleryImages } from "../data";

const cats = ["সকল", "ক্যাম্পাস", "শিক্ষা", "অনুষ্ঠান", "সুবিধা"];

export default function Gallery() {
  const [filter, setFilter] = useState("সকল");
  const items = filter === "সকল" ? galleryImages : galleryImages.filter(g => g.category === filter);

  return (
    <div className="animate-fade-in-up">
      <PageHeader title="ফটো গ্যালারি" subtitle="আমাদের ক্যাম্পাস ও কার্যক্রমের ঝলক" />

      <section className="py-12 max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {cats.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                filter === c
                  ? "bg-emerald-700 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-emerald-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((img, i) => (
            <div key={i} className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg cursor-pointer">
              <div className={`absolute inset-0 bg-gradient-to-br ${img.color} flex items-center justify-center`}>
                <div className="text-center text-white">
                  <div className="text-7xl mb-2 opacity-60">
                    {img.category === "ক্যাম্পাস" ? "🏛️" : img.category === "শিক্ষা" ? "📚" : img.category === "অনুষ্ঠান" ? "🎉" : "✨"}
                  </div>
                  <div className="text-2xl font-bold">{img.title}</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all flex items-end p-5 opacity-0 group-hover:opacity-100">
                <div className="text-white">
                  <span className="text-xs px-2 py-1 bg-amber-500 text-emerald-950 rounded font-bold">{img.category}</span>
                  <h3 className="text-xl font-bold mt-2">{img.title}</h3>
                  <p className="text-sm text-emerald-100 mt-1">দেখতে ক্লিক করুন →</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video section */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-emerald-900 mb-10">ভিডিও গ্যালারি</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "মাদরাসা পরিচিতি ভিডিও", duration: "৫:২৩" },
              { title: "বার্ষিক মাহফিল ২০২৫", duration: "১২:৪৫" },
              { title: "হিফজ সবিনা অনুষ্ঠান", duration: "৮:১৫" },
            ].map((v, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer group">
                <div className="aspect-video bg-gradient-to-br from-emerald-800 to-emerald-950 relative flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-amber-500 flex items-center justify-center group-hover:scale-110 transition">
                    <span className="text-2xl ml-1">▶</span>
                  </div>
                  <span className="absolute bottom-2 right-2 text-xs bg-black/70 text-white px-2 py-1 rounded">{v.duration}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-emerald-900">{v.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
