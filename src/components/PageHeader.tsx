export default function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="islamic-pattern text-white py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L37 23L60 30L37 37L30 60L23 37L0 30L23 23Z' fill='%23ffffff' fill-opacity='0.5'/%3E%3C/svg%3E")`
      }}></div>
      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">{title}</h1>
        {subtitle && <p className="text-emerald-100 text-lg">{subtitle}</p>}
        <div className="w-24 h-1 bg-amber-400 mx-auto mt-6"></div>
      </div>
    </section>
  );
}
