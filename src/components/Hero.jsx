function Hero() {
  const facts = [
    { value: "Тихо", label: "и уютно" },
    { value: "События", label: "каждую неделю" },
    { value: "Центр", label: "города" },
  ];
  return (
    <section className="relative overflow-hidden bg-[#f6f1e8] text-[#2f2c28]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(166,124,82,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(47,44,40,0.05),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-[#8b6b47]">
              Современная городская библиотека
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-[#2f2c28] sm:text-5xl lg:text-6xl">
              Пространство для чтения,
              <span className="block text-[#8b6b47]">учёбы и спокойной работы</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#5f5952] sm:text-lg">
              Уютная библиотека в центре города: книги, события, читальный зал
              и тёплая атмосфера, в которую приятно возвращаться.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#events"
                className="inline-flex items-center justify-center rounded-xl bg-[#8b6b47] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#75593b]"
              >
                Посмотреть события
              </a>
              <a
                href="#contacts"
                className="inline-flex items-center justify-center rounded-xl border border-[#d9ccbb] bg-white/50 px-6 py-3 text-sm font-medium text-[#2f2c28] transition hover:bg-white"
              >
                Связаться
              </a>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-2.5 sm:mt-8 sm:gap-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-[#e7dccd] bg-white/50 px-3 py-3 text-center backdrop-blur-sm"
                >
                  <div className="text-base font-semibold text-[#2f2c28] sm:text-lg">
                    {fact.value}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#8e8376] sm:text-[11px]">
                    {fact.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 top-8 hidden h-24 w-24 rounded-full bg-[#8b6b47]/10 blur-3xl sm:block" />
            <div className="absolute -right-6 bottom-8 hidden h-28 w-28 rounded-full bg-white/50 blur-3xl sm:block" />
            <div className="overflow-hidden rounded-3xl border border-[#e7dccd] bg-white/70 p-4 shadow-[0_20px_60px_rgba(47,44,40,0.08)] backdrop-blur-sm sm:p-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#ede2d3] bg-gradient-to-br from-[#fffaf4] via-[#f2e8da] to-[#e8dccd]">
                <div className="aspect-[4/4.8] w-full">
                  <div className="relative h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,107,71,0.12),transparent_35%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.7),transparent_40%)]" />
                    <div className="absolute left-8 top-12 h-36 w-16 rounded-md bg-[#d7c2a7] shadow-md" />
                    <div className="absolute left-20 top-8 h-40 w-14 rounded-md bg-[#b58f68] shadow-md" />
                    <div className="absolute left-32 top-16 h-32 w-16 rounded-md bg-[#8b6b47] shadow-md" />
                    <div className="absolute left-48 top-10 h-38 w-14 rounded-md bg-[#cdb69b] shadow-md" />
                    <div className="absolute right-10 bottom-12 h-32 w-40 rounded-[28px] border border-white/70 bg-white/60 shadow-lg backdrop-blur-sm" />
                    <div className="absolute right-24 bottom-20 h-10 w-10 rounded-full border border-white/70 bg-[#f7f1e7] shadow-sm" />
                    <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#d8ccb9]/80 to-transparent" />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#eadfce] bg-[#fffaf4]/80 px-4 py-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8e8376]">
                    Пространство
                  </p>
                  <p className="mt-2 text-base font-medium text-[#2f2c28] sm:text-lg">
                    Книги, тишина и живая культурная среда
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl border border-[#e4d8c8] bg-white/80 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8e8376]">
                    Формат
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#8b6b47] sm:text-base">
                    Чтение / Учёба
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;