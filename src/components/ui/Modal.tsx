// src/components/ui/Modal.tsx

export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl w-full max-w-lg shadow-lg">
        <div className="px-6 py-4 border-b font-semibold">{title}</div>
        <div className="p-6">{children}</div>
        <div className="px-6 py-4 border-t text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
