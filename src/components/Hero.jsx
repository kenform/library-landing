function Hero() {
  const facts = [
    { value: "Тихо", label: "и уютно" },
    { value: "События", label: "каждую неделю" },
    { value: "Центр", label: "города" },
  ];
  return (
    <section className="relative overflow-hidden bg-[#f6f1e8] text-[#2f2c28]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,107,71,0.14),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(47,44,40,0.05),transparent_30%)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#efe5d8]/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dccdbb] bg-white/60 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8b6b47] backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
              Современная городская библиотека
            </div>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.02] text-[#2f2c28] sm:text-5xl lg:text-6xl">
              Пространство для чтения,
              <span className="mt-1 block text-[#8b6b47]">
                учёбы и спокойной работы
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#5f5952] sm:text-lg">
              Уютная библиотека в центре города: книги, события, читальный зал
              и тёплая атмосфера, в которую приятно возвращаться.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#events"
                className="inline-flex items-center justify-center rounded-xl bg-[#8b6b47] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_rgba(139,107,71,0.18)] transition hover:bg-[#75593b]"
              >
                Посмотреть события
              </a>
              <a
                href="#contacts"
                className="inline-flex items-center justify-center rounded-xl border border-[#d9ccbb] bg-white/70 px-6 py-3 text-sm font-medium text-[#2f2c28] transition hover:bg-white"
              >
                Связаться
              </a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-[#e7dccd] bg-white/60 px-4 py-4 text-center shadow-[0_12px_30px_rgba(47,44,40,0.04)] backdrop-blur-sm"
                >
                  <div className="text-lg font-semibold text-[#2f2c28] sm:text-xl">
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
            <div className="absolute -left-8 top-10 hidden h-28 w-28 rounded-full bg-[#8b6b47]/10 blur-3xl sm:block" />
            <div className="absolute -right-8 bottom-10 hidden h-32 w-32 rounded-full bg-white/60 blur-3xl sm:block" />
            <div className="overflow-hidden rounded-[30px] border border-[#e7dccd] bg-white/72 p-4 shadow-[0_24px_70px_rgba(47,44,40,0.08)] backdrop-blur-sm sm:p-5">
              <div className="relative overflow-hidden rounded-[26px] border border-[#ede2d3] bg-gradient-to-br from-[#fffaf4] via-[#f4eadc] to-[#e8dccd]">
                <div className="aspect-[4/4.9] w-full">
                  <div className="relative h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,107,71,0.14),transparent_34%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.74),transparent_38%)]" />
                    <div className="absolute -left-10 top-8 h-44 w-44 rounded-full bg-[#8b6b47]/10 blur-3xl" />
                    <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-white/50 blur-3xl" />
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#dacdb9]/85 to-transparent" />
                    <div className="absolute left-5 top-5 rounded-full border border-[#dccdbb] bg-white/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#8b6b47] backdrop-blur-sm sm:left-6 sm:top-6">
                      Тихое пространство
                    </div>
                    <div className="absolute right-5 top-5 rounded-2xl border border-[#e3d6c6] bg-white/85 px-4 py-3 text-right shadow-[0_10px_25px_rgba(47,44,40,0.05)] backdrop-blur-sm sm:right-6 sm:top-6">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                        Сегодня
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#8b6b47]">
                        Открыто до 21:00
                      </p>
                    </div>
                    <div className="absolute left-8 top-16 h-36 w-[52px] rounded-[12px] bg-[#d7c2a7] shadow-[0_18px_30px_rgba(47,44,40,0.08)]" />
                    <div className="absolute left-[84px] top-10 h-42 w-[46px] rounded-[12px] bg-[#b58f68] shadow-[0_18px_30px_rgba(47,44,40,0.1)]" />
                    <div className="absolute left-[136px] top-[72px] h-32 w-[54px] rounded-[12px] bg-[#8b6b47] shadow-[0_18px_30px_rgba(47,44,40,0.12)]" />
                    <div className="absolute left-[194px] top-[52px] h-36 w-[46px] rounded-[12px] bg-[#cdb69b] shadow-[0_18px_30px_rgba(47,44,40,0.08)]" />
                    <div className="absolute left-8 top-14 h-1 w-[180px] rounded-full bg-white/25" />
                    <div className="absolute left-[74px] top-20 h-1 w-[112px] rounded-full bg-white/20" />
                    <div className="absolute right-8 top-[29%] h-44 w-44 rounded-[34px] border border-white/70 bg-white/55 shadow-[0_22px_44px_rgba(47,44,40,0.08)] backdrop-blur-sm" />
                    <div className="absolute right-24 top-[26%] h-12 w-12 rounded-full border border-white/70 bg-[#f7f1e7] shadow-[0_10px_20px_rgba(47,44,40,0.06)]" />
                    <div className="absolute right-[70px] top-[37%] h-[2px] w-16 rounded-full bg-[#cbb59b]/50" />
                    <div className="absolute right-[70px] top-[43%] h-[2px] w-24 rounded-full bg-[#cbb59b]/35" />
                    <div className="absolute bottom-6 left-6 right-6 grid gap-3 sm:grid-cols-[1.18fr_0.82fr]">
                      <div className="rounded-2xl border border-[#eadfce] bg-[#fffaf4]/82 px-4 py-4 shadow-[0_12px_28px_rgba(47,44,40,0.05)] backdrop-blur-sm">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                              Ближайшее событие
                            </p>
                            <p className="mt-2 text-base font-medium text-[#2f2c28] sm:text-lg">
                              Книжный клуб в субботу
                            </p>
                          </div>
                          <span className="rounded-full border border-[#e4d8c8] bg-white/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#8b6b47]">
                            18:30
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-[#5f5952]">
                          Небольшая встреча для тех, кто любит обсуждать хорошие
                          книги и делиться находками.
                        </p>
                      </div>
                      <div className="rounded-2xl border border-[#e4d8c8] bg-white/82 px-4 py-4 text-left shadow-[0_12px_28px_rgba(47,44,40,0.05)] backdrop-blur-sm sm:text-right">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                          Формат
                        </p>
                        <p className="mt-2 text-sm font-medium text-[#8b6b47] sm:text-base">
                          Чтение / Учёба
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[#5f5952]">
                          Спокойный ритм, мягкий свет и современная культурная среда.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#eadfce] bg-[#fffaf4]/82 px-4 py-4 sm:px-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8e8376]">
                    Пространство
                  </p>
                  <p className="mt-2 text-base font-medium text-[#2f2c28] sm:text-lg">
                    Книги, тишина и живая культурная среда
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl border border-[#e4d8c8] bg-white/85 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8e8376]">
                    Ритм
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#8b6b47] sm:text-base">
                    Спокойно / Современно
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