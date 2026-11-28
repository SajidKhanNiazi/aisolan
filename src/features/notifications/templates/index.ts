/**
 * BookPilot AI — Branded Transactional Email Templates
 * Phase 1G-A: Responsive HTML & Plain-Text Generation
 * Design: Bookzello white/blue palette, table-based inline-CSS layout for
 * Gmail, Outlook, and mobile email clients, with stacked label/value cards.
 */

import type {
  NotificationTemplateKey,
  NotificationTemplatePayload,
} from "../types";

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

type DetailTone = "default" | "muted" | "highlight";

interface DetailCardRow {
  label: string;
  value: string;
  tone?: DetailTone;
}

type BadgeVariant = "success" | "info" | "danger";

const EMAIL_FONT_FAMILY =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const BADGE_STYLES: Record<
  BadgeVariant,
  { bg: string; color: string; border: string }
> = {
  success: { bg: "#ecfdf5", color: "#047857", border: "#a7f3d0" },
  info: { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe" },
  danger: { bg: "#fef2f2", color: "#b91c1c", border: "#fecaca" },
};

const DETAIL_ROW_STYLES: Record<
  DetailTone,
  { bg: string; labelColor: string; valueColor: string; strike: boolean }
> = {
  default: {
    bg: "#ffffff",
    labelColor: "#64748b",
    valueColor: "#0f172a",
    strike: false,
  },
  muted: {
    bg: "#ffffff",
    labelColor: "#94a3b8",
    valueColor: "#64748b",
    strike: true,
  },
  highlight: {
    bg: "#eff6ff",
    labelColor: "#1d4ed8",
    valueColor: "#1d4ed8",
    strike: false,
  },
};

/**
 * Formats price from minor currency units (e.g. 4500 GBP -> £45.00)
 */
export function formatCurrencyFromMinor(minorUnits: number, currency = "GBP"): string {
  const safeMinor = Number.isFinite(minorUnits) ? minorUnits : 0;
  const major = safeMinor / 100;
  try {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: currency.toUpperCase(),
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(major);
  } catch {
    return `${currency.toUpperCase()} ${major.toFixed(2)}`;
  }
}

/**
 * Formats appointment ISO timestamp into human-readable date & time in the salon's timezone.
 */
export function formatAppointmentDateTime(
  isoDateStr: string,
  timeZone = "Europe/London"
): { formattedDate: string; formattedTime: string; timeZoneLabel: string } {
  try {
    const d = new Date(isoDateStr);
    const formattedDate = d.toLocaleDateString("en-GB", {
      timeZone,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const formattedTime = d.toLocaleTimeString("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    return {
      formattedDate,
      formattedTime,
      timeZoneLabel: timeZone,
    };
  } catch {
    return {
      formattedDate: isoDateStr,
      formattedTime: "",
      timeZoneLabel: timeZone,
    };
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderStatusBadge(labelHtml: string, variant: BadgeVariant): string {
  const s = BADGE_STYLES[variant];
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; margin: 0 0 16px 0;">
    <tbody>
      <tr>
        <td style="background-color: ${s.bg}; color: ${s.color}; border: 1px solid ${s.border}; border-radius: 9999px; padding: 6px 12px; font-family: ${EMAIL_FONT_FAMILY}; font-size: 12px; font-weight: 700; line-height: 1.2; letter-spacing: 0.03em; text-transform: uppercase;">
          ${labelHtml}
        </td>
      </tr>
    </tbody>
  </table>`;
}

function renderHeading(text: string): string {
  return `<h2 style="margin: 0 0 12px 0; padding: 0; font-family: ${EMAIL_FONT_FAMILY}; font-size: 22px; font-weight: 700; line-height: 1.3; color: #0f172a; word-break: break-word;">${escapeHtml(text)}</h2>`;
}

function renderParagraph(innerHtml: string): string {
  return `<p style="margin: 0 0 24px 0; padding: 0; font-family: ${EMAIL_FONT_FAMILY}; font-size: 15px; line-height: 1.6; color: #334155;">${innerHtml}</p>`;
}

/**
 * Renders an email-safe, white rounded card with stacked vertical label/value pairs,
 * 8px label-to-value spacing, subtle dividers, and safe word wrapping.
 */
function renderDetailsCard(rows: DetailCardRow[]): string {
  const rowsHtml = rows
    .map((row, index) => {
      const tone = row.tone ?? "default";
      const style = DETAIL_ROW_STYLES[tone];
      const isLast = index === rows.length - 1;
      const borderBottom = isLast ? "" : " border-bottom: 1px solid #e2e8f0;";
      const strikeCss = style.strike ? " text-decoration: line-through;" : "";

      return `<tr>
        <td style="padding: 14px 18px; background-color: ${style.bg};${borderBottom} font-family: ${EMAIL_FONT_FAMILY}; vertical-align: top;">
          <div style="margin: 0 0 8px 0; padding: 0; font-family: ${EMAIL_FONT_FAMILY}; font-size: 11px; font-weight: 600; line-height: 1.4; letter-spacing: 0.06em; text-transform: uppercase; color: ${style.labelColor};">
            ${escapeHtml(row.label)}
          </div>
          <div style="margin: 0; padding: 0; font-family: ${EMAIL_FONT_FAMILY}; font-size: 15px; font-weight: 700; line-height: 1.45; color: ${style.valueColor}; word-break: break-word; overflow-wrap: anywhere;${strikeCss}">
            ${escapeHtml(row.value)}
          </div>
        </td>
      </tr>`;
    })
    .join("");

  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 0; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin: 0 0 24px 0;">
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>`;
}

function renderPrimaryButton(href: string, labelHtml: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; border-collapse: collapse; margin: 8px 0 0 0;">
    <tbody>
      <tr>
        <td align="center" bgcolor="#2563eb" style="background-color: #2563eb; border-radius: 10px;">
          <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="display: block; width: 100%; box-sizing: border-box; padding: 15px 24px; font-family: ${EMAIL_FONT_FAMILY}; font-size: 15px; font-weight: 600; line-height: 1.3; color: #ffffff; text-decoration: none; text-align: center; border-radius: 10px;">
            ${labelHtml}
          </a>
        </td>
      </tr>
    </tbody>
  </table>`;
}

/**
 * Wraps inner content in a responsive, cross-client Bookzello HTML shell
 * using table-based layout and inline CSS.
 */
function wrapHtmlShell(title: string, bodyContent: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { margin: 0; padding: 0; background-color: #f1f5f9; }
    @media only screen and (min-width: 480px) {
      .email-content { padding: 32px 28px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: ${EMAIL_FONT_FAMILY}; color: #0f172a; -webkit-font-smoothing: antialiased;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; border-collapse: collapse; background-color: #f1f5f9;">
    <tbody>
      <tr>
        <td align="center" style="padding: 20px 12px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; max-width: 600px; table-layout: fixed; border-collapse: separate; border-spacing: 0; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
            <tbody>
              <tr>
                <td bgcolor="#1d4ed8" style="background-color: #1d4ed8; background-image: linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%); padding: 28px 24px; text-align: center; color: #ffffff;">
                  <h1 style="margin: 0; padding: 0; font-family: ${EMAIL_FONT_FAMILY}; font-size: 20px; font-weight: 700; line-height: 1.3; letter-spacing: -0.02em; color: #ffffff;">${escapeHtml(title)}</h1>
                  <p style="margin: 6px 0 0 0; padding: 0; font-family: ${EMAIL_FONT_FAMILY}; font-size: 13px; font-weight: 500; line-height: 1.4; color: #dbeafe;">Powered by Bookzello</p>
                </td>
              </tr>
              <tr>
                <td class="email-content" style="padding: 24px 20px; background-color: #ffffff; font-family: ${EMAIL_FONT_FAMILY}; color: #0f172a;">
                  ${bodyContent}
                </td>
              </tr>
              <tr>
                <td style="background-color: #f8fafc; padding: 20px 24px; border-top: 1px solid #e2e8f0; text-align: center; font-family: ${EMAIL_FONT_FAMILY}; font-size: 12px; line-height: 1.5; color: #64748b;">
                  <p style="margin: 0 0 4px 0; padding: 0;">This is an automated transactional notification regarding your appointment.</p>
                  <p style="margin: 0; padding: 0;">&copy; ${new Date().getFullYear()} Bookzello. All rights reserved.</p>
                </td>
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;
}

/**
 * Renders a complete transactional email based on template key and payload.
 */
export function renderEmailTemplate(
  templateKey: NotificationTemplateKey,
  payload: NotificationTemplatePayload,
  appUrl = "https://bookzello.com"
): RenderedEmail {
  const {
    business_name,
    business_slug,
    business_phone,
    business_email,
    business_timezone = "Europe/London",
    customer_name,
    service_name,
    staff_name,
    starts_at,
    previous_starts_at,
    duration_minutes,
    price_minor,
    currency = "GBP",
    booking_reference,
    cancellation_reason,
    management_url,
  } = payload;

  const currentDt = formatAppointmentDateTime(starts_at, business_timezone);
  const formattedPrice = formatCurrencyFromMinor(price_minor, currency);
  const cleanAppUrl = appUrl.replace(/\/+$/, "");

  // Safe CTA button: Only render if valid management_url is present
  const hasManagementUrl = Boolean(management_url && management_url.trim().length > 0);
  const ctaButtonHtml = hasManagementUrl
    ? renderPrimaryButton(management_url!, "Manage or Reschedule Booking &rarr;")
    : `<p style="font-family: ${EMAIL_FONT_FAMILY}; font-size: 13px; line-height: 1.5; color: #64748b; margin: 16px 0 0 0; text-align: center;">
         Need to make changes? Contact ${escapeHtml(business_name)} directly at ${escapeHtml(
        business_phone || business_email || "the salon"
      )}.
       </p>`;

  switch (templateKey) {
    // -------------------------------------------------------------------------
    // 1. Customer Booking Confirmation
    // -------------------------------------------------------------------------
    case "customer_booking_confirmation": {
      const subject = `Booking Confirmed — ${business_name} (${booking_reference})`;

      const detailsCard = renderDetailsCard([
        { label: "Booking Reference", value: booking_reference },
        { label: "Service", value: service_name },
        { label: "Specialist", value: staff_name },
        { label: "Date", value: currentDt.formattedDate },
        {
          label: "Time",
          value: `${currentDt.formattedTime} (${currentDt.timeZoneLabel})`,
        },
        { label: "Duration", value: `${duration_minutes} minutes` },
        { label: "Price", value: formattedPrice },
      ]);

      const bodyHtml = `
        ${renderStatusBadge("&#10003; Confirmed Appointment", "success")}
        ${renderHeading(`Hi ${customer_name}, you're booked!`)}
        ${renderParagraph(
          `Your appointment at <strong>${escapeHtml(business_name)}</strong> has been successfully confirmed. Here are your appointment details:`
        )}
        ${detailsCard}
        ${ctaButtonHtml}
      `;

      const text = `
BOOKING CONFIRMED — ${business_name.toUpperCase()}
Reference: ${booking_reference}

Hi ${customer_name},

Your appointment at ${business_name} has been confirmed.

APPOINTMENT DETAILS:
- Service: ${service_name}
- Specialist: ${staff_name}
- Date: ${currentDt.formattedDate}
- Time: ${currentDt.formattedTime} (${currentDt.timeZoneLabel})
- Duration: ${duration_minutes} mins
- Total: ${formattedPrice}

${
  hasManagementUrl
    ? `MANAGE YOUR BOOKING:\n${management_url}\n`
    : `Need to reschedule or cancel? Contact ${business_name} directly at ${business_phone || business_email || "the salon"}.\n`
}
Thank you for booking with ${business_name}.
Powered by Bookzello
      `.trim();

      return {
        subject,
        html: wrapHtmlShell(business_name, bodyHtml),
        text,
      };
    }

    // -------------------------------------------------------------------------
    // 2. Customer Rescheduling Confirmation
    // -------------------------------------------------------------------------
    case "customer_rescheduling_confirmation": {
      const subject = `Appointment Updated — ${business_name} (${booking_reference})`;
      const prevDt = previous_starts_at
        ? formatAppointmentDateTime(previous_starts_at, business_timezone)
        : null;

      const rows: DetailCardRow[] = [
        { label: "Booking Reference", value: booking_reference },
        { label: "Service", value: service_name },
        { label: "Specialist", value: staff_name },
      ];
      if (prevDt) {
        rows.push({
          label: "Previous Slot",
          value: `${prevDt.formattedDate} at ${prevDt.formattedTime}`,
          tone: "muted",
        });
      }
      rows.push({
        label: "New Time",
        value: `${currentDt.formattedDate} at ${currentDt.formattedTime} (${currentDt.timeZoneLabel})`,
        tone: "highlight",
      });

      const bodyHtml = `
        ${renderStatusBadge("&#8635; Rescheduled", "info")}
        ${renderHeading("Your appointment has been updated")}
        ${renderParagraph(
          `Hi ${escapeHtml(customer_name)}, your appointment at <strong>${escapeHtml(
            business_name
          )}</strong> has been rescheduled to a new time.`
        )}
        ${renderDetailsCard(rows)}
        ${ctaButtonHtml}
      `;

      const text = `
APPOINTMENT UPDATED — ${business_name.toUpperCase()}
Reference: ${booking_reference}

Hi ${customer_name},

Your appointment at ${business_name} has been rescheduled.

NEW DETAILS:
- Service: ${service_name}
- Specialist: ${staff_name}
${prevDt ? `- Previous Slot: ${prevDt.formattedDate} at ${prevDt.formattedTime}\n` : ""}- New Slot: ${currentDt.formattedDate} at ${currentDt.formattedTime} (${currentDt.timeZoneLabel})

${
  hasManagementUrl
    ? `MANAGE YOUR BOOKING:\n${management_url}\n`
    : `Need further changes? Contact ${business_name} at ${business_phone || business_email || "the salon"}.\n`
}
Powered by Bookzello
      `.trim();

      return {
        subject,
        html: wrapHtmlShell(business_name, bodyHtml),
        text,
      };
    }

    // -------------------------------------------------------------------------
    // 3. Customer Cancellation Confirmation
    // -------------------------------------------------------------------------
    case "customer_cancellation_confirmation": {
      const subject = `Appointment Cancelled — ${business_name} (${booking_reference})`;

      const rows: DetailCardRow[] = [
        { label: "Service", value: service_name },
        { label: "Specialist", value: staff_name },
        {
          label: "Cancelled Slot",
          value: `${currentDt.formattedDate} at ${currentDt.formattedTime}`,
        },
      ];
      if (cancellation_reason) {
        rows.push({ label: "Reason", value: cancellation_reason });
      }

      const bodyHtml = `
        ${renderStatusBadge("&#10005; Cancelled", "danger")}
        ${renderHeading("Appointment Cancelled")}
        ${renderParagraph(
          `Hi ${escapeHtml(customer_name)}, your appointment with reference <strong>${escapeHtml(
            booking_reference
          )}</strong> has been cancelled.`
        )}
        ${renderDetailsCard(rows)}
        <p style="font-family: ${EMAIL_FONT_FAMILY}; font-size: 14px; color: #475569; line-height: 1.5; margin: 0 0 16px 0;">
          This timeslot has been released. If you would like to book a new appointment in the future, you are welcome to visit our booking page at any time.
        </p>
        ${renderPrimaryButton(
          `${cleanAppUrl}/booking/${business_slug}`,
          "Book a New Appointment &rarr;"
        )}
      `;

      const text = `
APPOINTMENT CANCELLED — ${business_name.toUpperCase()}
Reference: ${booking_reference}

Hi ${customer_name},

Your appointment for ${service_name} on ${currentDt.formattedDate} at ${currentDt.formattedTime} has been cancelled.
${cancellation_reason ? `Reason: ${cancellation_reason}\n` : ""}
Your reserved slot has been released. If you wish to rebook, please visit:
${cleanAppUrl}/booking/${business_slug}

Powered by Bookzello
      `.trim();

      return {
        subject,
        html: wrapHtmlShell(business_name, bodyHtml),
        text,
      };
    }

    // -------------------------------------------------------------------------
    // 3B. Customer Appointment Reminder
    // -------------------------------------------------------------------------
    case "customer_appointment_reminder": {
      const subject = `Reminder: Your upcoming appointment at ${business_name} (${booking_reference})`;

      const rows: DetailCardRow[] = [
        { label: "Booking Reference", value: booking_reference },
        { label: "Service", value: service_name },
        { label: "Specialist", value: staff_name },
        { label: "Date", value: currentDt.formattedDate },
        {
          label: "Time",
          value: `${currentDt.formattedTime} (${currentDt.timeZoneLabel})`,
        },
        { label: "Duration", value: `${duration_minutes} minutes` },
        { label: "Price", value: formattedPrice },
      ];
      if (payload.business_address) {
        rows.push({
          label: "Location",
          value: String(payload.business_address),
        });
      }

      const bodyHtml = `
        ${renderStatusBadge("&#9200; Upcoming Appointment Reminder", "info")}
        ${renderHeading(`Hi ${customer_name}, we look forward to seeing you soon!`)}
        ${renderParagraph(
          `This is a friendly reminder of your upcoming appointment at <strong>${escapeHtml(business_name)}</strong>. Please review your appointment details below:`
        )}
        ${renderDetailsCard(rows)}
        ${ctaButtonHtml}
      `;

      const text = `
APPOINTMENT REMINDER — ${business_name.toUpperCase()}
Reference: ${booking_reference}

Hi ${customer_name},

This is a reminder of your upcoming appointment at ${business_name}.

APPOINTMENT DETAILS:
- Service: ${service_name}
- Specialist: ${staff_name}
- Date: ${currentDt.formattedDate}
- Time: ${currentDt.formattedTime} (${currentDt.timeZoneLabel})
- Duration: ${duration_minutes} mins
- Total: ${formattedPrice}
${payload.business_address ? `- Location: ${payload.business_address}\n` : ""}${
        hasManagementUrl
          ? `MANAGE YOUR BOOKING:\n${management_url}\n`
          : `Need to reschedule or reach out? Contact ${business_name} at ${business_phone || business_email || "the salon"}.\n`
      }
We look forward to seeing you.
Powered by Bookzello
      `.trim();

      return {
        subject,
        html: wrapHtmlShell(business_name, bodyHtml),
        text,
      };
    }

    // -------------------------------------------------------------------------
    // 4. Owner New Booking Alert
    // -------------------------------------------------------------------------
    case "owner_new_booking_alert": {
      const subject = `[New Booking] ${customer_name} — ${service_name} (${booking_reference})`;
      const dashboardUrl = `${cleanAppUrl}/dashboard/${business_slug}/appointments`;

      const rows: DetailCardRow[] = [
        { label: "Customer", value: customer_name },
        { label: "Service", value: service_name },
        { label: "Assigned Specialist", value: staff_name },
        {
          label: "Date & Time",
          value: `${currentDt.formattedDate} at ${currentDt.formattedTime} (${currentDt.timeZoneLabel})`,
        },
        { label: "Price", value: formattedPrice },
        { label: "Reference", value: booking_reference },
      ];

      const bodyHtml = `
        ${renderStatusBadge("New Booking Received", "success")}
        ${renderHeading("New Appointment Booked")}
        ${renderParagraph(
          `A new appointment has been scheduled at <strong>${escapeHtml(business_name)}</strong>:`
        )}
        ${renderDetailsCard(rows)}
        ${renderPrimaryButton(dashboardUrl, "View in Owner Dashboard &rarr;")}
      `;

      const text = `
NEW BOOKING ALERT — ${business_name}
Customer: ${customer_name}
Service: ${service_name}
Specialist: ${staff_name}
Date/Time: ${currentDt.formattedDate} at ${currentDt.formattedTime} (${currentDt.timeZoneLabel})
Reference: ${booking_reference}
Price: ${formattedPrice}

View appointment in dashboard:
${dashboardUrl}

Powered by Bookzello
      `.trim();

      return {
        subject,
        html: wrapHtmlShell(`${business_name} Dashboard`, bodyHtml),
        text,
      };
    }

    // -------------------------------------------------------------------------
    // 5. Owner Reschedule Alert
    // -------------------------------------------------------------------------
    case "owner_reschedule_alert": {
      const subject = `[Rescheduled] ${customer_name} — ${service_name} (${booking_reference})`;
      const dashboardUrl = `${cleanAppUrl}/dashboard/${business_slug}/appointments`;
      const prevDt = previous_starts_at
        ? formatAppointmentDateTime(previous_starts_at, business_timezone)
        : null;

      const rows: DetailCardRow[] = [
        { label: "Customer", value: customer_name },
        { label: "Service", value: service_name },
        { label: "Specialist", value: staff_name },
      ];
      if (prevDt) {
        rows.push({
          label: "Previous Slot",
          value: `${prevDt.formattedDate} at ${prevDt.formattedTime}`,
          tone: "muted",
        });
      }
      rows.push({
        label: "New Slot",
        value: `${currentDt.formattedDate} at ${currentDt.formattedTime} (${currentDt.timeZoneLabel})`,
        tone: "highlight",
      });

      const bodyHtml = `
        ${renderStatusBadge("Appointment Rescheduled", "info")}
        ${renderHeading("Appointment Moved to New Time")}
        ${renderParagraph(
          `An appointment for <strong>${escapeHtml(customer_name)}</strong> has been rescheduled:`
        )}
        ${renderDetailsCard(rows)}
        ${renderPrimaryButton(dashboardUrl, "View in Owner Dashboard &rarr;")}
      `;

      const text = `
RESCHEDULE ALERT — ${business_name}
Customer: ${customer_name}
Service: ${service_name}
Specialist: ${staff_name}
${prevDt ? `Previous Slot: ${prevDt.formattedDate} at ${prevDt.formattedTime}\n` : ""}New Slot: ${currentDt.formattedDate} at ${currentDt.formattedTime} (${currentDt.timeZoneLabel})
Reference: ${booking_reference}

View appointment in dashboard:
${dashboardUrl}

Powered by Bookzello
      `.trim();

      return {
        subject,
        html: wrapHtmlShell(`${business_name} Dashboard`, bodyHtml),
        text,
      };
    }

    // -------------------------------------------------------------------------
    // 6. Owner Cancellation Alert
    // -------------------------------------------------------------------------
    case "owner_cancellation_alert": {
      const subject = `[Cancelled] ${customer_name} — ${service_name} (${booking_reference})`;
      const dashboardUrl = `${cleanAppUrl}/dashboard/${business_slug}/appointments`;

      const rows: DetailCardRow[] = [
        { label: "Customer", value: customer_name },
        { label: "Service", value: service_name },
        { label: "Specialist", value: staff_name },
        {
          label: "Cancelled Slot",
          value: `${currentDt.formattedDate} at ${currentDt.formattedTime}`,
        },
      ];
      if (cancellation_reason) {
        rows.push({ label: "Reason", value: cancellation_reason });
      }

      const bodyHtml = `
        ${renderStatusBadge("Appointment Cancelled", "danger")}
        ${renderHeading("Appointment Cancelled")}
        ${renderParagraph(
          `An appointment for <strong>${escapeHtml(customer_name)}</strong> has been cancelled and the slot has been released:`
        )}
        ${renderDetailsCard(rows)}
        ${renderPrimaryButton(dashboardUrl, "View in Owner Dashboard &rarr;")}
      `;

      const text = `
CANCELLATION ALERT — ${business_name}
Customer: ${customer_name}
Service: ${service_name}
Specialist: ${staff_name}
Slot: ${currentDt.formattedDate} at ${currentDt.formattedTime}
Reference: ${booking_reference}
${cancellation_reason ? `Reason: ${cancellation_reason}\n` : ""}
View in dashboard:
${dashboardUrl}

Powered by Bookzello
      `.trim();

      return {
        subject,
        html: wrapHtmlShell(`${business_name} Dashboard`, bodyHtml),
        text,
      };
    }
  }
}
