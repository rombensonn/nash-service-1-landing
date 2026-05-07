import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync("app/page.tsx", "utf8");
const leadForm = readFileSync("components/LeadForm.tsx", "utf8");

describe("editorial copy", () => {
  it("uses local, human copy in the main landing sections", () => {
    expect(page).toContain("Переобуться, проверить ходовую, заменить масло или разобраться с тормозами можно по записи");
    expect(page).toContain("Не нужно гадать, куда ехать: выберите, что сейчас важнее");
    expect(page).toContain("Цены помогают заранее понять порядок суммы");
    expect(page).toContain("Мы на Набережной улице, 29к1, цокольный этаж");
  });

  it("keeps form microcopy concrete and appointment-focused", () => {
    expect(leadForm).toContain("Оставьте телефон — администратор уточнит задачу и предложит удобное время");
    expect(leadForm).toContain("Например: R17, спускает колесо или появился стук справа");
    expect(leadForm).toContain("Заявка не бронирует время автоматически");
  });

  it("does not use banned or generic marketing phrases", () => {
    const allCopy = `${page}\n${leadForm}`.toLowerCase();
    for (const phrase of [
      "лучший автосервис",
      "самые низкие цены",
      "ремонт любой сложности",
      "гарантируем 100%",
      "без очередей всегда",
      "точная цена онлайн",
      "индивидуальный подход",
      "команда профессионалов",
      "премиальный сервис"
    ]) {
      expect(allCopy).not.toContain(phrase);
    }
  });
});
