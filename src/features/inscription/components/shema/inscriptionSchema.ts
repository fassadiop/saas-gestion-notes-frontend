import { z } from "zod";

export const inscriptionSchema = z.object({
  nom: z.string().min(2, "Nom requis"),
  prenom: z.string().min(2, "Prénom requis"),
  date_naissance: z.string().min(1, "Date requise"),
  sexe: z.enum(["M", "F"]),

  region_id: z.number().min(1),
  departement_id: z.number().min(1),

  parent_nom: z.string().min(2),
  parent_prenom: z.string().min(2),
  parent_cni: z.string().min(5),
  parent_telephone: z
    .string()
    .regex(/^(70|75|76|77|78)\d{7}$/, "Numéro invalide"),
  parent_email: z.string().email().optional().or(z.literal("")),

  classe_id: z.string().min(1),
  annee_id: z.string().min(1),
});