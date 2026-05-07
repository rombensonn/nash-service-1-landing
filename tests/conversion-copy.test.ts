import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync("app/page.tsx", "utf8");
const leadForm = readFileSync("components/LeadForm.tsx", "utf8");

describe("conversion copy", () => {
  it("uses specific hero calls to action for both business directions", () => {
    expect(page).toContain("Записаться на шиномонтаж");
    expect(page).toContain("Записаться в автосервис");
    expect(page).toContain("Позвонить в сервис");
  });

  it("keeps the hero form short and appointment-focused", () => {
    expect(leadForm).toContain("Оставьте телефон — администратор уточнит задачу и предложит удобное время");
    expect(leadForm).not.toContain("Имя <span");
  });
});
