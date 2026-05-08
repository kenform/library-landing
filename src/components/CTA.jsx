function CTA() {
  return (
    <section className="bg-[#f6f1e8] text-[#2f2c28]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="rounded-3xl border border-[#e7dccd] bg-white/70 px-6 py-10 text-center shadow-[0_16px_40px_rgba(47,44,40,0.05)] sm:px-8 sm:py-12 lg:px-12 lg:py-16">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#8b6b47]">
            Приходите
          </p>
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Библиотека может стать вашим спокойным местом в городе
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#5f5952] sm:text-lg">
            Загляните почитать, поработать, выбрать книгу или узнать о ближайших
            событиях. Если удобнее — просто напишите нам в Telegram.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://t.me/example"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-w-[220px] items-center justify-center rounded-xl bg-[#8b6b47] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#75593b]"
            >
              Написать в Telegram
            </a>
            <a
              href="#events"
              className="inline-flex min-w-[220px] items-center justify-center rounded-xl border border-[#d8cab8] bg-white px-6 py-3 text-sm font-medium text-[#2f2c28] transition hover:bg-[#f7f1e8]"
            >
              Посмотреть события
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default CTA;