export default function Mensagem({ tipo, texto }) {
  if (!texto) return null;

  const cor = tipo === "sucesso" ? "text-green-600" : "text-red-600";
  const papel = tipo === "sucesso" ? "status" : "alert";

  return (
    <p role={papel} className={`mt-4 text-center ${cor}`}>
      {texto}
    </p>
  );
}