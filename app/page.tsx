import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100">
      
      {/* Header */}
      <header className="flex items-center justify-between bg-cyan-700 px-8 py-5 text-white shadow-md">
        <h1 className="text-2xl font-bold">
          + Saúde
        </h1>

        <div className="flex gap-4">
          <Link href="/login">
            <button className="rounded-lg bg-white px-4 py-2 font-semibold text-cyan-700 hover:bg-slate-200">
              Entrar
            </button>
          </Link>

          <Link href="/cadastro">
            <button className="rounded-lg border border-white px-4 py-2 hover:bg-cyan-600">
              Cadastro
            </button>
          </Link>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="flex flex-col items-center justify-center px-6 py-20 text-center">

        <h1 className="mb-5 text-5xl font-bold text-slate-800">
          🩺 Monitoramento de Saúde
        </h1>

        <p className="max-w-2xl text-lg text-slate-600">
          Tecnologia e cuidado para acompanhar sua saúde
          de forma simples, segura e inteligente.
        </p>

        <Link href="/cadastro">
          <button className="mt-8 rounded-xl bg-cyan-700 px-8 py-4 text-lg font-semibold text-white hover:bg-cyan-800">
            Começar Agora
          </button>
        </Link>

      </main>

      {/* Cards */}
      <section className="grid gap-6 px-8 pb-20 md:grid-cols-3">

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-2 text-xl font-bold">
            💙 Acompanhamento
          </h2>

          <p className="text-slate-600">
            Registro simples das informações de saúde.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-2 text-xl font-bold">
            📊 Monitoramento
          </h2>

          <p className="text-slate-600">
            Visualização inteligente dos dados do paciente.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-2 text-xl font-bold">
            🔒 Segurança
          </h2>

          <p className="text-slate-600">
            Dados organizados e protegidos.
          </p>
        </div>

      </section>
    </div>
  );
}