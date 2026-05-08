function Services() {
  const services = [
    {
      title: "Читальный зал",
      description:
        "Тихое пространство для чтения, занятий и спокойной работы без лишнего шума.",
      icon: "◐",
    },
    {
      title: "Новые книги",
      description:
        "Свежие поступления, тематические подборки и интересные издания для взрослых и детей.",
      icon: "✦",
    },
    {
      title: "Мероприятия",
      description:
        "Лекции, книжные клубы, встречи с авторами и культурные события для посетителей.",
      icon: "◌",
    },
    {
      title: "Wi-Fi и рабочие места",
      description:
        "Удобные столы, интернет и комфортная обстановка для учёбы и работы.",
      icon: "⌂",
    },
    {
      title: "Помощь библиотекаря",
      description:
        "Подскажем, что почитать, как найти нужную книгу и где искать полезные материалы.",
      icon: "◎",
    },
  ];
  return (
    <section id="services" className="bg-[#f6f1e8] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd1c1] bg-white/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8b6b47] backdrop-blur-sm sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
            Возможности
          </div>
          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Всё, что делает библиотеку удобным городским пространством
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5f5952] sm:text-lg">
            Здесь можно читать, учиться, работать, находить новые книги и быть
            частью спокойной культурной среды.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-[24px] border border-[#e7dccd] bg-white/75 p-5 shadow-[0_16px_40px_rgba(47,44,40,0.05)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_22px_55px_rgba(47,44,40,0.08)] sm:p-6"
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#8b6b47]/6 blur-3xl transition duration-300 group-hover:bg-[#8b6b47]/10" />
              <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/40 to-transparent" />
              <div className="relative flex h-full flex-col">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#eadfce] bg-[#fffaf4] text-lg text-[#8b6b47] shadow-[0_10px_24px_rgba(47,44,40,0.04)]">
                      <span aria-hidden="true">{service.icon}</span>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                        Возможность
                      </p>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[#b29a81]">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                    </div>
                  </div>
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#8b6b47]" />
                </div>
                <h3 className="text-xl font-medium leading-snug text-[#2f2c28]">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#5f5952] sm:text-base">
                  {service.description}
                </p>
                <div className="mt-6 border-t border-[#eadfce] pt-4">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                    Современное культурное пространство
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Services;