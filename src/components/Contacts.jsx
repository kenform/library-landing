function Contacts() {
  return (
    <section id="contacts" className="bg-[#fbf7f1] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="rounded-[30px] border border-[#e7dccd] bg-white/78 p-6 shadow-[0_20px_50px_rgba(47,44,40,0.05)] backdrop-blur-sm sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd1c1] bg-[#fffaf4]/90 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8b6b47] sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
              Контакты
            </div>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Приходите в библиотеку в удобное время
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#5f5952] sm:text-lg">
              Мы находимся в центре города. Можно спокойно зайти почитать,
              поработать, посмотреть события или просто написать нам в Telegram.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#eadfce] bg-[#fffaf4]/92 p-4 shadow-[0_10px_24px_rgba(47,44,40,0.03)]">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  Адрес
                </p>
                <p className="mt-2 text-base font-medium leading-7 text-[#2f2c28] sm:text-lg">
                  г. Москва, ул. Книжная, 12
                </p>
              </div>
              <div className="rounded-2xl border border-[#eadfce] bg-[#fffaf4]/92 p-4 shadow-[0_10px_24px_rgba(47,44,40,0.03)]">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  График
                </p>
                <p className="mt-2 text-base font-medium leading-7 text-[#2f2c28] sm:text-lg">
                  Пн-Вс 10:00–21:00
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <a
                href="tel:+79990000000"
                className="rounded-2xl border border-[#eadfce] bg-white/92 p-4 shadow-[0_10px_24px_rgba(47,44,40,0.03)] transition hover:bg-white"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  Телефон
                </p>
                <p className="mt-2 text-base font-medium leading-7 text-[#2f2c28] sm:text-lg">
                  +7 (999) 000-00-00
                </p>
              </a>
              <a
                href="https://t.me/example"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-[#eadfce] bg-white/92 p-4 shadow-[0_10px_24px_rgba(47,44,40,0.03)] transition hover:bg-white"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                  Telegram
                </p>
                <p className="mt-2 text-base font-medium leading-7 text-[#2f2c28] sm:text-lg">
                  Написать в Telegram
                </p>
              </a>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://t.me/example"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#8b6b47] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_rgba(139,107,71,0.18)] transition hover:bg-[#75593b]"
              >
                Связаться
              </a>
              <a
                href="tel:+79990000000"
                className="inline-flex items-center justify-center rounded-xl border border-[#d9ccbb] bg-white/82 px-6 py-3 text-sm font-medium text-[#2f2c28] transition hover:bg-white"
              >
                Позвонить
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[30px] border border-[#e7dccd] bg-white/78 shadow-[0_20px_50px_rgba(47,44,40,0.05)] backdrop-blur-sm">
            <div className="relative h-[340px] sm:h-[400px] lg:h-full">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(47,44,40,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(47,44,40,0.05)_1px,transparent_1px)] bg-[size:34px_34px]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,107,71,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(47,44,40,0.04),transparent_28%)]" />
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/55 to-transparent" />
              <div className="absolute left-[16%] top-[20%] h-20 w-20 rounded-full bg-white/50 blur-3xl" />
              <div className="absolute right-[12%] bottom-[16%] h-24 w-24 rounded-full bg-[#8b6b47]/12 blur-3xl" />
              <div className="absolute left-[16%] top-[18%] rounded-full border border-[#e5d8c8] bg-white/88 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#8b6b47] shadow-[0_10px_24px_rgba(47,44,40,0.04)] backdrop-blur-sm">
                Москва
              </div>
              <div className="absolute left-[18%] top-[42%] h-2.5 w-2.5 rounded-full bg-[#c7af93]" />
              <div className="absolute left-[30%] top-[32%] h-2.5 w-2.5 rounded-full bg-[#c7af93]" />
              <div className="absolute left-[58%] top-[26%] h-2.5 w-2.5 rounded-full bg-[#c7af93]" />
              <div className="absolute right-[22%] top-[40%] h-2.5 w-2.5 rounded-full bg-[#c7af93]" />
              <div className="absolute right-[28%] bottom-[30%] h-2.5 w-2.5 rounded-full bg-[#c7af93]" />
              <div className="absolute left-[20%] top-[40%] h-px w-[18%] rotate-[18deg] bg-[#d8cab8]" />
              <div className="absolute left-[30%] top-[34%] h-px w-[26%] -rotate-[12deg] bg-[#d8cab8]" />
              <div className="absolute left-[54%] top-[29%] h-px w-[18%] rotate-[24deg] bg-[#d8cab8]" />
              <div className="absolute left-[50%] top-[56%] h-px w-[20%] -rotate-[18deg] bg-[#d8cab8]" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-[#8b6b47] shadow-[0_0_0_6px_rgba(139,107,71,0.14)]" />
                  <div className="mt-3 rounded-2xl border border-[#e4d8c8] bg-white/88 px-4 py-3 text-center shadow-[0_12px_28px_rgba(47,44,40,0.05)] backdrop-blur-sm">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                      Локация
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#2f2c28] sm:text-base">
                      Центр города
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="grid gap-3 sm:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-2xl border border-[#eadfce] bg-[#fffaf4]/92 px-4 py-4 shadow-[0_12px_28px_rgba(47,44,40,0.05)] backdrop-blur-sm">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                      Маршрут
                    </p>
                    <p className="mt-2 text-base font-medium text-[#2f2c28] sm:text-lg">
                      Удобно найти и приятно зайти
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#5f5952]">
                      Тихое место в городе, куда легко зайти за книгой, учёбой
                      или спокойным вечером.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#e4d8c8] bg-white/88 px-4 py-4 shadow-[0_12px_28px_rgba(47,44,40,0.05)] backdrop-blur-sm">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#8e8376]">
                      Формат
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#8b6b47] sm:text-base">
                      Чтение / Учёба
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#5f5952]">
                      Спокойное пространство с живой культурной средой.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Contacts;