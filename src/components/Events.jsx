function Events() {
  const events = [
    {
      day: "12",
      month: "мая",
      category: "Лекция",
      title: "Лекция о современной литературе",
      description:
        "Спокойный разговор о новых книгах, чтении и том, как меняется литературная среда сегодня.",
      meta: "19:00 • Большой зал",
    },
    {
      day: "15",
      month: "мая",
      category: "Книжный клуб",
      title: "Книжный клуб",
      description:
        "Встреча для тех, кто любит обсуждать прочитанное и открывать книги вместе с другими.",
      meta: "18:30 • Читальный зал",
    },
    {
      day: "18",
      month: "мая",
      category: "Для детей",
      title: "Детское чтение",
      description:
        "Чтение вслух, добрые истории и мягкий формат знакомства детей с книгами.",
      meta: "12:00 • Детская зона",
    },
    {
      day: "22",
      month: "мая",
      category: "Открытая встреча",
      title: "Открытая встреча для гостей",
      description:
        "Небольшое событие о библиотеке, её возможностях, подборках книг и культурной программе.",
      meta: "17:00 • Городская гостиная",
    },
  ];
  return (
    <section id="events" className="bg-[#fbf7f1] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd1c1] bg-white/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8b6b47] backdrop-blur-sm sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
            События
          </div>
          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Ближайшие встречи и мероприятия
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5f5952] sm:text-lg">
            Лекции, клубы и камерные события, которые делают библиотеку живым и
            тёплым городским местом.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {events.map((event) => (
            <article
              key={`${event.day}-${event.month}-${event.title}`}
              className="group flex h-full flex-col rounded-[24px] border border-[#e7dccd] bg-white/75 p-4 shadow-[0_16px_40px_rgba(47,44,40,0.05)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_22px_55px_rgba(47,44,40,0.08)] sm:p-5"
            >
              <div className="rounded-[20px] border border-[#efe4d7] bg-gradient-to-br from-[#fffaf4] via-[#f5ebde] to-[#eadfce] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border border-white/70 bg-white/70 shadow-[0_12px_24px_rgba(47,44,40,0.05)]">
                    <span className="text-3xl font-semibold leading-none text-[#2f2c28]">
                      {event.day}
                    </span>
                    <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#8b6b47]">
                      {event.month}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex rounded-full border border-[#e3d6c6] bg-white/80 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#8b6b47]">
                      {event.category}
                    </span>
                    <p className="mt-3 text-sm font-medium text-[#5f5952]">
                      {event.meta}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                <h3 className="text-xl font-medium leading-snug text-[#2f2c28]">
                  {event.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#5f5952] sm:text-base">
                  {event.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#eadfce] pt-4">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                    Камерное событие
                  </span>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-xl border border-[#d8cab8] bg-white px-4 py-2.5 text-sm font-medium text-[#2f2c28] transition hover:bg-[#f7f1e8]"
                  >
                    Подробнее
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Events;