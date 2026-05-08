function Footer() {
  return (
    <footer className="border-t border-[#e7dccd] bg-[#fbf7f1] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 border-b border-[#e7dccd] pb-10 md:grid-cols-2 lg:grid-cols-[1.15fr_0.9fr_0.9fr_1fr] lg:gap-8">
          <div className="max-w-sm">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd1c1] bg-white/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8b6b47] backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#8b6b47]" />
              LIBRARY
            </div>
            <p className="mt-5 text-sm leading-6 text-[#5f5952] sm:text-base">
              Современная городская библиотека для чтения, учёбы, спокойной
              работы и культурных встреч.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-[#8b6b47]">
              Навигация
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5f5952]">
              <li>
                <a href="#about" className="transition hover:text-[#2f2c28]">
                  О библиотеке
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-[#2f2c28]">
                  Возможности
                </a>
              </li>
              <li>
                <a href="#books" className="transition hover:text-[#2f2c28]">
                  Книги
                </a>
              </li>
              <li>
                <a href="#events" className="transition hover:text-[#2f2c28]">
                  События
                </a>
              </li>
              <li>
                <a href="#contacts" className="transition hover:text-[#2f2c28]">
                  Контакты
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-[#8b6b47]">
              Контакты
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5f5952]">
              <li>
                <a
                  href="tel:+79990000000"
                  className="transition hover:text-[#2f2c28]"
                >
                  +7 (999) 000-00-00
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/example"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#2f2c28]"
                >
                  Telegram
                </a>
              </li>
              <li>Пн-Вс 10:00–21:00</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-[#8b6b47]">
              Адрес
            </h3>
            <p className="mt-4 text-sm leading-6 text-[#5f5952] sm:text-base">
              г. Москва, ул. Книжная, 12
              <br />
              Центр города
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#8e8376]">
            © 2026 LIBRARY. Все права защищены.
          </p>
          <p className="text-sm text-[#8e8376]">
            Спокойное пространство для чтения и культурных встреч
          </p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;