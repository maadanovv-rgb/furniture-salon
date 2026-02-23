export default function ContactsPage() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Контакты</h1>
        <p className="mt-2 text-zinc-600 max-w-2xl">
          Оставьте заявку — мы свяжемся и сделаем расчёт. Можно добавить WhatsApp/Telegram и карту.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 rounded-[24px] border border-zinc-200 bg-white p-6">
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-zinc-700">Имя</label>
              <input className="mt-1 w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none focus:border-zinc-400" />
            </div>
            <div>
              <label className="text-sm text-zinc-700">Телефон / WhatsApp</label>
              <input className="mt-1 w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none focus:border-zinc-400" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm text-zinc-700">Что нужно?</label>
              <textarea className="mt-1 w-full min-h-28 rounded-2xl border border-zinc-200 px-4 py-3 outline-none focus:border-zinc-400" />
            </div>
            <button
              type="button"
              className="sm:col-span-2 rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 transition"
            >
              Отправить заявку
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 rounded-[24px] border border-zinc-200 bg-zinc-50 p-6">
          <div className="text-sm text-zinc-600">Адрес</div>
          <div className="mt-1 font-medium">Добавим ваш адрес</div>

          <div className="mt-4 text-sm text-zinc-600">Телефон</div>
          <div className="mt-1 font-medium">+996 XXX XXX XXX</div>

          <div className="mt-4 text-sm text-zinc-600">График</div>
          <div className="mt-1 font-medium">Ежедневно 10:00 — 19:00</div>

          <div className="mt-6 h-48 rounded-2xl bg-white border border-zinc-200" />
          <div className="mt-2 text-xs text-zinc-500">Здесь будет карта</div>
        </div>
      </div>
    </section>
  );
}
