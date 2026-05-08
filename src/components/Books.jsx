function Books() {
  const books = [
    {
      title: "Город и тишина",
      genre: "Эссе / современная проза",
      description:
        "Книга о том, как находить внимание, покой и смысл в большом городе.",
      color: "from-[#d7c0a1] via-[#b78f66] to-[#7f5d3f]",
      accent: "bg-[#f3e7d7]",
      line: "bg-white/30",
      category: "Essays",
    },
    {
      title: "Люди, которые читают",
      genre: "Нон-фикшн / культура",
      description:
        "О чтении как привычке, удовольствии и способе лучше понимать мир вокруг.",
      color: "from-[#c9d0bd] via-[#95a182] to-[#687454]",
      accent: "bg-[#eef1e8]",
      line: "bg-white/25",
      category: "Culture",
    },
    {
      title: "Тёплый свет библиотеки",
      genre: "Художественная литература",
      description:
        "Спокойная история о встречах, памяти и маленьких переменах в жизни людей.",
      color: "from-[#dfc7b8] via-[#c39a7e] to-[#9f7257]",
      accent: "bg-[#f6e8de]",
      line: "bg-white/28",
      category: "Fiction",
    },
    {
      title: "Медленное знание",
      genre: "Гуманитарная литература",
      description:
        "Подборка для тех, кто любит вдумчивое чтение, исследование идей и тишину.",
      color: "from-[#d2cbe0] via-[#9a8caf] to-[#6f627f]",
      accent: "bg-[#efebf6]",
      line: "bg-white/24",
      category: "Ideas",
    },
  ];
  return (
    <section id="books" className="bg-[#f6f1e8] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd1c1] bg-white/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8b6b47] backdrop-blur-sm sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
            Книги
          </div>
          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Новые книги и подборки
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5f5952] sm:text-lg">
            Небольшая витрина новых поступлений и уютных подборок, с которых
            приятно начать знакомство с библиотекой.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {books.map((book, index) => (
            <article
              key={book.title}
              className="group rounded-[26px] border border-[#e7dccd] bg-white/78 p-4 shadow-[0_18px_42px_rgba(47,44,40,0.05)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_58px_rgba(47,44,40,0.08)] sm:p-5"
            >
              <div className="relative overflow-hidden rounded-[22px] border border-white/50 bg-[#faf5ee] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]">
                <div
                  className={`relative overflow-hidden rounded-[20px] bg-gradient-to-br ${book.color} shadow-[0_22px_40px_rgba(47,44,40,0.16)]`}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.22),transparent_40%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.20),transparent_30%)]" />
                  <div className="absolute inset-y-0 left-0 w-[18px] bg-black/12" />
                  <div className="absolute inset-y-0 left-[18px] w-px bg-white/25" />
                  <div className="absolute left-0 top-0 h-full w-12 bg-[linear-gradient(to_right,rgba(0,0,0,0.16),transparent)]" />
                  <div className="absolute left-[30px] top-5 bottom-5 w-px bg-white/16" />
                  <div className="relative aspect-[3/4] px-4 py-4">
                    <div className="flex h-full flex-col justify-between">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-2">
                          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm">
                            Новинка
                          </span>
                          <p className="text-[9px] uppercase tracking-[0.22em] text-white/70">
                            {book.category}
                          </p>
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-white/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div>
                        <div className="mb-4 space-y-2">
                          <div className={`h-px w-16 ${book.line}`} />
                          <div className={`h-px w-10 ${book.line}`} />
                        </div>
                        <p className="max-w-[82%] text-[22px] font-semibold leading-[1.08] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)]">
                          {book.title}
                        </p>
                        <p className="mt-3 max-w-[78%] text-[11px] leading-5 text-white/80">
                          Небольшая editorial-подборка для спокойного чтения и
                          внимательного взгляда.
                        </p>
                        <div className="mt-4 flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${book.accent}`} />
                          <span className="text-[10px] uppercase tracking-[0.18em] text-white/80">
                            Library selection
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center rounded-2xl border border-[#eee2d4] bg-white/82 px-3.5 py-3 shadow-[0_10px_24px_rgba(47,44,40,0.04)]">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                      Жанр
                    </p>
                    <p className="mt-1 text-sm font-medium leading-5 text-[#8b6b47]">
                      {book.genre}
                    </p>
                  </div>
                  <div className="mx-3 h-10 w-px bg-[#eadfce]" />
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                      Категория
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#2f2c28]">
                      {book.category}
                    </p>
                  </div>
                </div>
              </div>
              <div className="px-1 pb-1 pt-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-medium leading-snug text-[#2f2c28]">
                    {book.title}
                  </h3>
                  <span className="rounded-full border border-[#eadfce] bg-[#fffaf4] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#8b6b47]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#8b6b47]">
                  {book.genre}
                </p>
                <p className="mt-3 text-sm leading-6 text-[#5f5952] sm:text-base">
                  {book.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Books;