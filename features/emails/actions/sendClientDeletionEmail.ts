"use server";

import { resend } from "@/lib/resend";
import { RegistrationEmailType } from "../types";
import { ClientAccountDeletion } from "../templates/ClientAccountDeletion";

export async function sendClientDeletion(data: RegistrationEmailType) {
  await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to: data.email,
    subject: "ACCOUNT REMOVAL",
    react: ClientAccountDeletion(data),
  });
}
