import { createContext, useContext, useEffect, useState } from "react";

type AnneeContextType = {
  anneeId: number | null;
  loading: boolean;
};

const AnneeContext = createContext<AnneeContextType | null>(null);

export function AnneeProvider({ children }: { children: React.ReactNode }) {
  const [anneeId, setAnneeId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        // 👉 À remplacer par API backend plus tard
        // const res = await getAnneeActive();
        // setAnneeId(res.id);

        setAnneeId(1);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  return (
    <AnneeContext.Provider value={{ anneeId, loading }}>
      {children}
    </AnneeContext.Provider>
  );
}

export function useAnnee() {
  const ctx = useContext(AnneeContext);
  if (!ctx) throw new Error("useAnnee must be used within AnneeProvider");
  return ctx;
}