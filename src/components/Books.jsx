function Books() {
  const books = [
    {
      title: "Город и тишина",
      genre: "Эссе / современная проза",
      description: "Книга о том, как находить внимание, покой и смысл в большом городе.",
      color: "from-[#c9b08d] to-[#8b6b47]",
    },
    {
      title: "Люди, которые читают",
      genre: "Нон-фикшн / культура",
      description: "О чтении как привычке, удовольствии и способе лучше понимать мир вокруг.",
      color: "from-[#bfc8b2] to-[#7b8a68]",
    },
    {
      title: "Тёплый свет библиотеки",
      genre: "Художественная литература",
      description: "Спокойная история о встречах, памяти и маленьких переменах в жизни людей.",
      color: "from-[#d8c5b3] to-[#a77f62]",
    },
    {
      title: "Медленное знание",
      genre: "Гуманитарная литература",
      description: "Подборка для тех, кто любит вдумчивое чтение, исследование идей и тишину.",
      color: "from-[#c7c0d6] to-[#7f748f]",
    },
  ];
  return (
    <section id="books" className="bg-[#f6f1e8] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#8b6b47]">
            Книги
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Новые книги и подборки
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5f5952] sm:text-lg">
            Небольшая витрина новых поступлений и уютных подборок, с которых приятно начать знакомство с библиотекой.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((book) => (
            <article
              key={book.title}
              className="rounded-2xl border border-[#e7dccd] bg-white/70 p-4 shadow-[0_12px_30px_rgba(47,44,40,0.04)] transition hover:bg-white hover:shadow-[0_16px_40px_rgba(47,44,40,0.06)]"
            >
              <div className={`overflow-hidden rounded-xl bg-gradient-to-br ${book.color}`}>
                <div className="flex aspect-[3/4] items-end justify-start p-4">
                  <div className="max-w-[80%]">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/80">
                      Новинка
                    </p>
                    <p className="mt-2 text-lg font-medium leading-snug text-white">
                      {book.title}
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm font-medium text-[#8b6b47]">
                {book.genre}
              </p>
              <p className="mt-3 text-sm leading-6 text-[#5f5952] sm:text-base">
                {book.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Books;