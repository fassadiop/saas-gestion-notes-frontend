import {
  activerClasse,
  desactiverClasse,
  type Classe,
} from "../../../services/classes.api";

export default function ClasseActions({
  classe,
  onUpdated,
}: {
  classe: Classe;
  onUpdated: () => void;
}) {
  const toggle = async () => {
    classe.actif
      ? await desactiverClasse(classe.id)
      : await activerClasse(classe.id);
    onUpdated();
  };

  return (
    <button
      className={`px-2 py-1 text-sm rounded text-white ${
        classe.actif ? "bg-red-600" : "bg-green-600"
      }`}
      onClick={toggle}
    >
      {classe.actif ? "Désactiver" : "Activer"}
    </button>
  );
}
