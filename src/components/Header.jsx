function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8dccb]/80 bg-[#f6f1e8]/85 text-[#2f2c28] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="text-lg font-semibold tracking-[0.22em] text-[#2f2c28] transition hover:text-[#8b6b47]"
        >
          LIBRARY
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="text-sm text-[#5f5952] transition hover:text-[#2f2c28]"
          >
            О библиотеке
          </a>
          <a
            href="#services"
            className="text-sm text-[#5f5952] transition hover:text-[#2f2c28]"
          >
            Возможности
          </a>
          <a
            href="#books"
            className="text-sm text-[#5f5952] transition hover:text-[#2f2c28]"
          >
            Книги
          </a>
          <a
            href="#events"
            className="text-sm text-[#5f5952] transition hover:text-[#2f2c28]"
          >
            События
          </a>
          <a
            href="#contacts"
            className="text-sm text-[#5f5952] transition hover:text-[#2f2c28]"
          >
            Контакты
          </a>
        </nav>
        <a
          href="https://t.me/example"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-[#8b6b47] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#75593b] sm:px-5"
        >
          Связаться
        </a>
      </div>
    </header>
  );
}
export default Header;