"use server";

import { z } from "zod";
import { IClientInfo } from "../hooks/useGetClientInfo";

/*
 * Contact form handler for self-hosting.
 *
 * Submissions are validated and then sent as JSON to the endpoint in
 * CONTACT_FORM_WEBHOOK_URL (for example your CRM, intake system or an email
 * forwarding service). If that variable is not set, the form does not claim
 * success: visitors are asked to call instead, so no inquiry is silently lost.
 *
 * reCAPTCHA v3: when RECAPTCHA_SECRET_KEY is set, every submission must carry
 * a token that Google verifies with a score at or above RECAPTCHA_MIN_SCORE.
 * A missing, invalid or unverifiable token is refused. When the secret is not
 * set, no check is made.
 */

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
});

export type IContactForm = z.infer<typeof contactFormSchema>;

const NOT_CONNECTED_MESSAGE =
  "Online submissions are temporarily unavailable. Please call us at (833) 667-7355.";

type ReCaptchaResult =
  | { checked: false }
  | { checked: true; passed: boolean; score: number | null };

async function checkReCaptcha(token: string): Promise<ReCaptchaResult> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return { checked: false };
  if (!token) return { checked: true, passed: false, score: null };

  const minimumScore = Number(process.env.RECAPTCHA_MIN_SCORE ?? "0.3");
  try {
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    const result = (await response.json()) as { success?: boolean; score?: number };
    const score = typeof result.score === "number" ? result.score : null;
    const passed = result.success === true && score !== null && score >= minimumScore;
    return { checked: true, passed, score };
  } catch {
    return { checked: true, passed: false, score: null };
  }
}

export async function submitContactForm(
  data: IContactForm,
  token: string,
  clientInfo: IClientInfo,
  event_name: string
) {
  const parsed = contactFormSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: "Please check the form and try again." };
  }

  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("CONTACT_FORM_WEBHOOK_URL is not set; submission not delivered.");
    return { success: false, error: NOT_CONNECTED_MESSAGE };
  }

  const recaptcha = await checkReCaptcha(token);
  if (recaptcha.checked && !recaptcha.passed) {
    return { success: false, error: NOT_CONNECTED_MESSAGE };
  }

  const submission = {
    ...parsed.data,
    fullName: `${parsed.data.firstName} ${parsed.data.lastName}`,
    form: event_name,
    eventId: clientInfo.eventId,
    pageUrl: clientInfo.locationHref,
    userAgent: clientInfo.userAgent,
    ip: clientInfo.ip,
    recaptchaScore: recaptcha.checked ? recaptcha.score : null,
    submittedAt: new Date().toISOString(),
  };

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
    if (!response.ok) {
      console.error(`Contact form webhook returned ${response.status}.`);
      return { success: false, error: NOT_CONNECTED_MESSAGE };
    }
  } catch {
    console.error("Contact form webhook request failed.");
    return { success: false, error: NOT_CONNECTED_MESSAGE };
  }

  return { success: true };
}
