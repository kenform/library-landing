function Events() {
  const events = [
    {
      date: "12 мая",
      title: "Лекция о современной литературе",
      description: "Спокойный разговор о новых книгах, чтении и том, как меняется литературная среда сегодня.",
    },
    {
      date: "15 мая",
      title: "Книжный клуб",
      description: "Встреча для тех, кто любит обсуждать прочитанное и открывать книги вместе с другими.",
    },
    {
      date: "18 мая",
      title: "Детское чтение",
      description: "Чтение вслух, добрые истории и мягкий формат знакомства детей с книгами.",
    },
    {
      date: "22 мая",
      title: "Открытая встреча для гостей",
      description: "Небольшое событие о библиотеке, её возможностях, подборках книг и культурной программе.",
    },
  ];
  return (
    <section id="events" className="bg-[#fbf7f1] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#8b6b47]">
            События
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Ближайшие встречи и мероприятия
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5f5952] sm:text-lg">
            Лекции, клубы и камерные события, которые делают библиотеку живым и тёплым городским местом.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {events.map((event) => (
            <article
              key={`${event.date}-${event.title}`}
              className="flex h-full flex-col rounded-2xl border border-[#e7dccd] bg-white/70 p-5 shadow-[0_12px_30px_rgba(47,44,40,0.04)] transition hover:bg-white hover:shadow-[0_16px_40px_rgba(47,44,40,0.06)] sm:p-6"
            >
              <div className="inline-flex w-fit items-center rounded-full bg-[#f1e7d9] px-3 py-1 text-sm font-medium text-[#8b6b47]">
                {event.date}
              </div>
              <h3 className="mt-4 text-lg font-medium leading-snug sm:text-xl">
                {event.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-[#5f5952] sm:text-base">
                {event.description}
              </p>
              <button
                type="button"
                className="mt-5 inline-flex items-center justify-center rounded-xl border border-[#d8cab8] bg-white px-4 py-3 text-sm font-medium text-[#2f2c28] transition hover:bg-[#f7f1e8]"
              >
                Подробнее
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Events;