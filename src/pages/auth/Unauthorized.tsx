export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow text-center">
        <h1 className="text-xl font-bold mb-2 text-red-600">
          Accès refusé
        </h1>
        <p className="text-gray-600">
          Vous n’avez pas les droits pour accéder à cette page.
        </p>
      </div>
    </div>
  );
}
