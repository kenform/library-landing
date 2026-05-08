function About() {
  const facts = [
    {
      title: "Тихие зоны",
      description:
        "Пространства для чтения, сосредоточенной работы и спокойной учёбы без лишнего шума.",
    },
    {
      title: "Книжный фонд",
      description:
        "Художественная литература, нон-фикшн, детские книги и тематические подборки для разных интересов.",
    },
    {
      title: "Культурные события",
      description:
        "Лекции, встречи, клубы и камерные мероприятия, которые делают библиотеку живым городским местом.",
    },
  ];
  return (
    <section id="about" className="relative overflow-hidden bg-[#fbf7f1] text-[#2f2c28]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,107,71,0.10),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(47,44,40,0.04),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd1c1] bg-white/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8b6b47] backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
              О библиотеке
            </div>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Не просто библиотека, а спокойное культурное пространство
            </h2>
            <p className="mt-5 text-base leading-7 text-[#5f5952] sm:text-lg">
              Здесь можно читать, учиться, работать, находить новые книги и
              просто проводить время в тишине и хорошем ритме. Мы хотим, чтобы
              библиотека ощущалась не строгим учреждением, а тёплым и удобным
              местом для мысли, внимания и встреч.
            </p>
            <p className="mt-4 text-base leading-7 text-[#5f5952] sm:text-lg">
              Простая навигация, приятная атмосфера, культурные события и
              уважение к личному темпу делают это пространство открытым для
              школьников, студентов, взрослых читателей и всех, кому важно
              спокойствие среди города.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#e7dccd] bg-white/70 px-4 py-4 shadow-[0_12px_30px_rgba(47,44,40,0.04)] backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  Атмосфера
                </p>
                <p className="mt-2 text-sm font-medium text-[#2f2c28] sm:text-base">
                  Спокойная, светлая и живая
                </p>
              </div>
              <div className="rounded-2xl border border-[#e7dccd] bg-white/70 px-4 py-4 shadow-[0_12px_30px_rgba(47,44,40,0.04)] backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  Формат
                </p>
                <p className="mt-2 text-sm font-medium text-[#2f2c28] sm:text-base">
                  Чтение, учёба и встречи
                </p>
              </div>
              <div className="rounded-2xl border border-[#e7dccd] bg-white/70 px-4 py-4 shadow-[0_12px_30px_rgba(47,44,40,0.04)] backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  Ритм
                </p>
                <p className="mt-2 text-sm font-medium text-[#2f2c28] sm:text-base">
                  Современно и без суеты
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-[28px] border border-[#e7dccd] bg-white/75 p-4 shadow-[0_18px_50px_rgba(47,44,40,0.06)] backdrop-blur-sm sm:p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-[#efe4d7] bg-gradient-to-br from-[#fffaf4] via-[#f5ebde] to-[#eadfce] p-5 sm:p-6">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                    Пространство
                  </p>
                  <h3 className="mt-3 text-xl font-medium leading-snug text-[#2f2c28]">
                    Место, где приятно остаться дольше
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#5f5952] sm:text-base">
                    Тёплые материалы, мягкий свет и спокойная композиция делают
                    библиотеку частью повседневной городской жизни.
                  </p>
                </div>
                <div className="rounded-[24px] border border-[#e8dccb] bg-[#fffaf4]/85 p-5 shadow-[0_12px_30px_rgba(47,44,40,0.04)] sm:p-6">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                    Подход
                  </p>
                  <p className="mt-3 text-lg font-medium text-[#2f2c28] sm:text-xl">
                    Тишина, внимание и культурная среда без формальности
                  </p>
                  <div className="mt-5 space-y-3">
                    <div className="rounded-2xl border border-[#eee2d4] bg-white/80 px-4 py-3">
                      <p className="text-sm font-medium text-[#2f2c28]">
                        Удобно зайти почитать
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#eee2d4] bg-white/80 px-4 py-3">
                      <p className="text-sm font-medium text-[#2f2c28]">
                        Спокойно поработать или позаниматься
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#eee2d4] bg-white/80 px-4 py-3">
                      <p className="text-sm font-medium text-[#2f2c28]">
                        Прийти на встречу, лекцию или клуб
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {facts.map((fact) => (
                <div
                  key={fact.title}
                  className="rounded-2xl border border-[#e7dccd] bg-white/70 p-5 shadow-[0_12px_30px_rgba(47,44,40,0.04)] transition hover:bg-white/80 sm:p-6"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                    Факт
                  </p>
                  <h3 className="mt-3 text-lg font-medium text-[#2f2c28] sm:text-xl">
                    {fact.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#5f5952] sm:text-base">
                    {fact.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;