function Services() {
  const services = [
    {
      title: "Читальный зал",
      description: "Тихое пространство для чтения, занятий и спокойной работы без лишнего шума.",
    },
    {
      title: "Новые книги",
      description: "Свежие поступления, тематические подборки и интересные издания для взрослых и детей.",
    },
    {
      title: "Мероприятия",
      description: "Лекции, книжные клубы, встречи с авторами и культурные события для посетителей.",
    },
    {
      title: "Wi-Fi и рабочие места",
      description: "Удобные столы, интернет и комфортная обстановка для учёбы и работы.",
    },
    {
      title: "Помощь библиотекаря",
      description: "Подскажем, что почитать, как найти нужную книгу и где искать полезные материалы.",
    },
  ];
  return (
    <section id="services" className="bg-[#f6f1e8] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#8b6b47]">
            Возможности
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Всё, что делает библиотеку удобным городским пространством
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5f5952] sm:text-lg">
            Здесь можно читать, учиться, работать, находить новые книги и быть
            частью спокойной культурной среды.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="rounded-2xl border border-[#e7dccd] bg-white/70 p-5 shadow-[0_12px_30px_rgba(47,44,40,0.04)] transition hover:bg-white hover:shadow-[0_16px_40px_rgba(47,44,40,0.06)] sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8e8376]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
              </div>
              <h3 className="text-lg font-medium sm:text-xl">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5f5952] sm:text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Services;