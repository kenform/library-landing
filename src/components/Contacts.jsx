function Contacts() {
  return (
    <section id="contacts" className="bg-[#fbf7f1] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="rounded-2xl border border-[#e7dccd] bg-white/70 p-6 shadow-[0_12px_30px_rgba(47,44,40,0.04)] sm:p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#8b6b47]">
              Контакты
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Приходите в библиотеку в удобное время
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5f5952] sm:text-lg">
              Мы находимся в центре города. Можно спокойно зайти почитать,
              поработать, посмотреть события или просто написать нам в Telegram.
            </p>
            <div className="mt-8 space-y-5">
              <div>
                <p className="text-sm text-[#8e8376]">Адрес</p>
                <p className="mt-1 text-base font-medium text-[#2f2c28] sm:text-lg">
                  г. Москва, ул. Книжная, 12
                </p>
              </div>
              <div>
                <p className="text-sm text-[#8e8376]">График работы</p>
                <p className="mt-1 text-base font-medium text-[#2f2c28] sm:text-lg">
                  Пн-Вс 10:00–21:00
                </p>
              </div>
              <div>
                <p className="text-sm text-[#8e8376]">Телефон</p>
                <a
                  href="tel:+79990000000"
                  className="mt-1 inline-block text-base font-medium text-[#2f2c28] transition hover:text-[#8b6b47] sm:text-lg"
                >
                  +7 (999) 000-00-00
                </a>
              </div>
              <div>
                <p className="text-sm text-[#8e8376]">Telegram</p>
                <a
                  href="https://t.me/example"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-base font-medium text-[#2f2c28] transition hover:text-[#8b6b47] sm:text-lg"
                >
                  Написать в Telegram
                </a>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#e7dccd] bg-white/70 shadow-[0_12px_30px_rgba(47,44,40,0.04)]">
            <div className="relative h-[280px] sm:h-[340px] lg:h-full">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(47,44,40,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(47,44,40,0.05)_1px,transparent_1px)] bg-[size:34px_34px]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,107,71,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(47,44,40,0.04),transparent_28%)]" />
              <div className="absolute left-[22%] top-[28%] h-16 w-16 rounded-full bg-white/50 blur-2xl" />
              <div className="absolute right-[16%] bottom-[20%] h-20 w-20 rounded-full bg-[#8b6b47]/10 blur-3xl" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-[#8b6b47] shadow-[0_0_0_6px_rgba(139,107,71,0.12)]" />
                  <div className="mt-3 rounded-2xl border border-[#e4d8c8] bg-white/80 px-4 py-3 text-center backdrop-blur-sm">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#8e8376]">
                      Локация
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#2f2c28] sm:text-base">
                      Центр города
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/80 to-transparent px-5 py-5 sm:px-6">
                <p className="text-sm uppercase tracking-[0.18em] text-[#8e8376]">
                  Карта
                </p>
                <p className="mt-2 text-base font-medium text-[#2f2c28] sm:text-lg">
                  Удобно найти и приятно зайти
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Contacts;