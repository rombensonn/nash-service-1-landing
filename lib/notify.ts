import nodemailer from "nodemailer";
import { business, serviceTypeLabels } from "@/lib/constants";
import type { LeadFormInput } from "@/lib/lead-schema";

type NotificationLead = LeadFormInput & {
  id: string;
  createdAt: Date;
};

export function isLeadEmailConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      Number(process.env.SMTP_PORT || 0) &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.LEADS_EMAIL
  );
}

export async function sendLeadEmail(lead: NotificationLead): Promise<void> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 0);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.LEADS_EMAIL;

  if (!isLeadEmailConfigured() || !host || !port || !user || !pass || !to) {
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });

  const rows = [
    `Заявка: ${lead.id}`,
    `Дата: ${lead.createdAt.toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })}`,
    `Источник: ${lead.sourceSection}`,
    `Услуга: ${serviceTypeLabels[lead.serviceType]}`,
    lead.serviceSubtype ? `Конкретная услуга: ${lead.serviceSubtype}` : null,
    `Телефон: ${lead.phone}`,
    lead.name ? `Имя: ${lead.name}` : null,
    lead.carMakeModel ? `Авто: ${lead.carMakeModel}` : null,
    lead.wheelSize ? `Размер колес: ${lead.wheelSize}` : null,
    lead.preferredDateTime ? `Удобное время: ${lead.preferredDateTime}` : null,
    lead.comment ? `Комментарий: ${lead.comment}` : null,
    lead.photoUrl ? "Фото: приложено и сохранено в приватном хранилище. В письмо не прикрепляется." : null
  ].filter(Boolean);

  await transporter.sendMail({
    from: `"${business.name}" <${user}>`,
    to,
    subject: `Новая заявка с сайта ${business.name}: ${lead.id}`,
    text: rows.join("\n")
  });
}
