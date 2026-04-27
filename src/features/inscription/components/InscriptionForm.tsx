import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inscriptionSchema } from "./shema/inscriptionSchema";
import { createInscription } from "../../../api/inscriptionService";

import StepEleve from "./steps/StepEleve";
import StepLocalisation from "./steps/StepLocalisation";
import StepParent from "./steps/StepParent";
import StepScolarite from "./steps/StepScolarite";
import StepResume from "./steps/StepResume";

type Props = {
  onSuccess?: () => void;
  initialData?: any;
  isEdit?: boolean;
};

export default function InscriptionForm({
  onSuccess,
  initialData,
  isEdit,
}: Props) {
  const [step, setStep] = useState(1);

  const form = useForm({
    resolver: zodResolver(inscriptionSchema),
    mode: "onChange",
    defaultValues: initialData || {
      nom: "",
      prenom: "",
      date_naissance: "",
      sexe: "M",

      region_id: "",
      departement_id: "",

      parent_nom: "",
      parent_prenom: "",
      parent_cni: "",
      parent_telephone: "",
      parent_email: "",

      classe_id: "",
      annee_id: "",
    },
  });

  const next = () => {
    setStep((s) => s + 1);
  };

  const prev = () => setStep((s) => s - 1);

  const submit = async (data: any) => {
    try {
        if (isEdit) {
        console.log("Update à implémenter");
        // await updateInscription(...)
        } else {
        await createInscription(data);
        }

        if (onSuccess) onSuccess();

    } catch (err: any) {
        console.error(err);
        alert(err?.response?.data?.detail || "Erreur serveur");
    }
  };

  return (
    <form onSubmit={form.handleSubmit(submit)} className="space-y-6">
      {step === 1 && <StepEleve form={form} next={next} />}
      {step === 2 && <StepLocalisation form={form} next={next} prev={prev} />}
      {step === 3 && <StepParent form={form} next={next} prev={prev} />}
      {step === 4 && <StepScolarite form={form} next={next} prev={prev} />}
      {step === 5 && <StepResume form={form} prev={prev} />}
    </form>
  );
}