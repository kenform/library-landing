function CTA() {
  return (
    <section className="bg-[#f6f1e8] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-[30px] border border-[#e7dccd] bg-gradient-to-br from-[#fffaf4] via-[#f4eadc] to-[#eadfce] px-6 py-10 text-center shadow-[0_20px_50px_rgba(47,44,40,0.06)] sm:px-8 sm:py-12 lg:px-12 lg:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,107,71,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(47,44,40,0.04),transparent_28%)]" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/40 to-transparent" />
          <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-[#8b6b47]/8 blur-3xl" />
          <div className="absolute -right-8 bottom-8 h-32 w-32 rounded-full bg-white/50 blur-3xl" />
          <div className="absolute left-8 top-8 hidden gap-2 sm:flex">
            <div className="h-24 w-10 rounded-[10px] bg-[#d7c2a7] shadow-[0_14px_24px_rgba(47,44,40,0.08)]" />
            <div className="mt-4 h-20 w-8 rounded-[10px] bg-[#b58f68] shadow-[0_14px_24px_rgba(47,44,40,0.08)]" />
            <div className="mt-2 h-22 w-9 rounded-[10px] bg-[#8b6b47] shadow-[0_14px_24px_rgba(47,44,40,0.1)]" />
          </div>
          <div className="absolute bottom-8 right-8 hidden gap-2 sm:flex">
            <div className="h-20 w-8 rounded-[10px] bg-[#cdb69b] shadow-[0_14px_24px_rgba(47,44,40,0.06)]" />
            <div className="mt-3 h-24 w-10 rounded-[10px] bg-[#e2d3bf] shadow-[0_14px_24px_rgba(47,44,40,0.06)]" />
          </div>
          <div className="relative mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd1c1] bg-white/75 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8b6b47] backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
              Приходите
            </div>
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Библиотека может стать вашим
              <span className="mt-1 block text-[#8b6b47]">
                спокойным местом в городе
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#5f5952] sm:text-lg">
              Загляните почитать, поработать, выбрать книгу или узнать о
              ближайших событиях. Если удобнее — просто напишите нам в Telegram.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://t.me/example"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-w-[220px] items-center justify-center rounded-xl bg-[#8b6b47] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_rgba(139,107,71,0.18)] transition hover:bg-[#75593b]"
              >
                Написать в Telegram
              </a>
              <a
                href="#events"
                className="inline-flex min-w-[220px] items-center justify-center rounded-xl border border-[#d8cab8] bg-white/85 px-6 py-3 text-sm font-medium text-[#2f2c28] transition hover:bg-white"
              >
                Посмотреть события
              </a>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#eadfce] bg-white/70 px-4 py-4 shadow-[0_10px_24px_rgba(47,44,40,0.04)] backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  Формат
                </p>
                <p className="mt-2 text-sm font-medium text-[#2f2c28]">
                  Чтение и спокойная работа
                </p>
              </div>
              <div className="rounded-2xl border border-[#eadfce] bg-white/70 px-4 py-4 shadow-[0_10px_24px_rgba(47,44,40,0.04)] backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  События
                </p>
                <p className="mt-2 text-sm font-medium text-[#2f2c28]">
                  Лекции, клубы и встречи
                </p>
              </div>
              <div className="rounded-2xl border border-[#eadfce] bg-white/70 px-4 py-4 shadow-[0_10px_24px_rgba(47,44,40,0.04)] backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  Атмосфера
                </p>
                <p className="mt-2 text-sm font-medium text-[#2f2c28]">
                  Тихо, тепло и без суеты
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default CTA;