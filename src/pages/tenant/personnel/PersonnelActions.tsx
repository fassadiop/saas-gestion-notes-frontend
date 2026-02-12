import {
  activatePersonnel,
  deactivatePersonnel,
  type Personnel,
} from "../../../services/personnel.api";

interface Props {
  user: Personnel;
  onUpdated: () => void;
}

export default function PersonnelActions({
  user,
  onUpdated,
}: Props) {
  const toggle = async () => {
    if (user.is_active) {
      await deactivatePersonnel(user.id);
    } else {
      await activatePersonnel(user.id);
    }
    onUpdated();
  };

  return (
    <button
      className={`px-2 py-1 text-sm rounded text-white ${
        user.is_active ? "bg-red-600" : "bg-green-600"
      }`}
      onClick={toggle}
    >
      {user.is_active ? "Désactiver" : "Activer"}
    </button>
  );
}
