import { createServerFn } from "@tanstack/react-start";

export interface ContactSubmissionInput {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator((input: ContactSubmissionInput) => {
    const firstName = input.firstName.trim().slice(0, 100);
    const lastName = input.lastName.trim().slice(0, 100);
    const email = input.email.trim().slice(0, 200);
    const message = input.message.trim().slice(0, 3000);

    if (!email || !EMAIL_REGEX.test(email)) {
      throw new Error("Please enter a valid email address.");
    }

    return { firstName, lastName, email, message };
  })
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: inserted, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        message: data.message,
      })
      .select("id")
      .single();

    if (error || !inserted) {
      throw new Error("Could not save your message. Please try again.");
    }

    return { ok: true as const, id: inserted.id };
  });