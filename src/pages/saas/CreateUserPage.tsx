// src/pages/saas/CreateUserPage.tsx

import { useState } from "react";
import api from "../../api/axios";
import UserForm from "./components/forms/UserForm";
import UserScopeForm from "./components/forms/UserScopeForm";

const CreateUserPage = () => {
  const [userId, setUserId] = useState<number | null>(null);

  const handleUserCreated = (id: number) => {
    setUserId(id);
  };

  const handleSubmitScope = async (scopeData: any) => {
    await api.post("/user-scopes/", {
      ...scopeData,
      user: userId,
    });

    alert("Utilisateur + affectation créés ✅");
  };

  return (
    <div className="space-y-6">

      <h2 className="text-xl font-semibold">
        Création utilisateur & affectation
      </h2>

      {!userId ? (
        <UserForm onSuccess={handleUserCreated} />
      ) : (
        <UserScopeForm onSubmit={handleSubmitScope} />
      )}

    </div>
  );
};

export default CreateUserPage;