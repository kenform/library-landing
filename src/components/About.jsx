function About() {
  const facts = [
    {
      title: "Тихие зоны",
      description: "Пространства для чтения, сосредоточенной работы и спокойной учёбы без лишнего шума.",
    },
    {
      title: "Книжный фонд",
      description: "Художественная литература, нон-фикшн, детские книги и тематические подборки для разных интересов.",
    },
    {
      title: "Культурные события",
      description: "Лекции, встречи, клубы и камерные мероприятия, которые делают библиотеку живым городским местом.",
    },
  ];
  return (
    <section id="about" className="bg-[#fbf7f1] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#8b6b47]">
              О библиотеке
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Не просто библиотека, а спокойное городское пространство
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
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {facts.map((fact) => (
              <div
                key={fact.title}
                className="rounded-2xl border border-[#e7dccd] bg-white/70 p-5 shadow-[0_12px_30px_rgba(47,44,40,0.04)] sm:p-6"
              >
                <h3 className="text-lg font-medium text-[#2f2c28] sm:text-xl">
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
    </section>
  );
}
export default About;