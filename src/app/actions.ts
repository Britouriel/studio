"use server";
import { config } from "dotenv";
config();

import { z } from "zod";

const diagnosticRequestSchema = z.object({
  name: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères." }),
  email: z.string().email({ message: "Veuillez saisir une adresse e-mail valide." }),
  company: z.string().optional(),
  description: z.string().min(10, { message: "La description doit contenir au moins 10 caractères." }),
});

export async function submitDiagnosticRequest(values: z.infer<typeof diagnosticRequestSchema>) {
  const parsed = diagnosticRequestSchema.safeParse(values);

  if (!parsed.success) {
    const errorMessages = parsed.error.issues.map(issue => issue.message).join(' ');
    return { success: false, message: errorMessages || 'Données invalides.' };
  }

  // In a real application, you would process the data here:
  // - Save to a database
  // - Send an email notification
  // - Integrate with a CRM
  console.log("New diagnostic request received:", parsed.data);

  return { success: true, message: "Votre demande a été envoyée avec succès !" };
}
