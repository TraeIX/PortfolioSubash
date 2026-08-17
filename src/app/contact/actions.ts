"use server";

/**
 * Contact form submission — runs entirely on the server so the web3forms
 * access key never ships to the browser.
 *
 * Set the key in your environment (Vercel / .env.local):
 *   WEB3FORMS_ACCESS_KEY=your-access-key
 *
 * Until the key is set, the action returns a friendly "not configured"
 * error instead of failing silently.
 */

export type InquiryState = {
  ok: boolean;
  field?: "name" | "email";
  error?: string;
};

export async function sendInquiry(
  _prev: InquiryState | null,
  formData: FormData
): Promise<InquiryState> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return {
      ok: false,
      error: "The contact form is not configured yet. Please email me directly in the meantime.",
    };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const type = String(formData.get("type") ?? "");
  const message = String(formData.get("message") ?? "").trim();
  const budget = String(formData.get("budget") ?? "");
  const timeline = String(formData.get("timeline") ?? "");

  // Server-side validation mirrors the client checks — actions are public
  // endpoints, so the client checks are not a security boundary.
  if (!name) return { ok: false, field: "name", error: "Please tell me your name" };
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, field: "email", error: "That email does not look right" };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        type,
        message,
        budget,
        timeline,
        subject: `New inquiry from ${name}`,
      }),
    });

    const result = (await response.json()) as { success?: boolean };
    if (result.success) return { ok: true };
    return { ok: false, error: "Something went wrong. Please try again." };
  } catch {
    return { ok: false, error: "Unable to send your message. Please try again." };
  }
}
