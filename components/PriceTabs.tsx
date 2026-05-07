const priceGroups = [
  {
    label: "Автосервис",
    rows: [
      ["Диагностика ходовой", "от 1000 ₽"],
      ["Замена масла ДВС + фильтр + осмотр ходовой", "от 2000 ₽"],
      ["Замена колодок, дисковые", "от 2500 ₽ за ось"],
      ["Замена тормозных дисков и колодок", "от 4500 ₽ за ось"],
      ["Замена/смазка направляющих суппорта", "от 500 ₽ за суппорт"]
    ]
  },
  {
    label: "Шиномонтаж и диски",
    rows: [
      ["Порошковая покраска диска", "от 2300 ₽"],
      ["Алмазная проточка диска", "от 2500 ₽"],
      ["Ремонт/восстановление диска", "от 2000 ₽"],
      ["Аргоновая сварка/наварка", "от 250 ₽ за 1 см"],
      ["Полировка полок", "от 5500 ₽"]
    ]
  }
];

export function PriceTabs() {
  return (
    <div className="space-y-4" data-analytics-view-goal="view_prices">
      <div className="grid gap-5 xl:grid-cols-[repeat(2,minmax(0,1fr))]">
        {priceGroups.map((group) => (
          <section key={group.label} className="surface overflow-hidden">
            <h3 className="border-b border-slate-200 bg-[linear-gradient(135deg,#101827,#1f2a3d)] px-5 py-4 text-base font-extrabold text-white">
              {group.label}
            </h3>

            <div className="hidden md:block">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Ориентировочные цены: {group.label}</caption>
                <tbody>
                  {group.rows.map(([name, price]) => (
                    <tr key={name} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-b-0">
                      <th scope="row" className="px-5 py-4 text-base font-semibold leading-6 text-slate-800">
                        {name}
                      </th>
                      <td className="whitespace-nowrap px-5 py-4 text-right text-lg font-extrabold tabular-nums text-slate-950">
                        {price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-3 p-4 md:hidden">
              {group.rows.map(([name, price]) => (
                <div key={name} className="price-card p-4">
                  <p className="font-semibold text-slate-800">{name}</p>
                  <p className="mt-2 text-xl font-extrabold tabular-nums text-slate-950">{price}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="info-panel p-4 text-sm font-medium leading-6 text-slate-800 sm:p-5">
        Цены указаны ориентировочно и не являются публичной офертой. Итоговая стоимость зависит от автомобиля,
        состояния узлов, сложности работ и согласуется до начала ремонта.
      </div>
    </div>
  );
}
