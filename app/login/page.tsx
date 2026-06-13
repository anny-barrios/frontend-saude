"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function fazerLogin() {
    const adminEmail = "admin@saude.com";
    const adminSenha = "123456";

    if (email === adminEmail && senha === adminSenha) {

      Cookies.set("logado", "true", {
        expires: 7,
      });

      router.push("/dashboard");

    } else {
      setErro("Email ou senha inválidos");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="w-[400px] rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="mb-6 text-center text-3xl font-bold text-cyan-700">
          Entrar
        </h1>

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg border p-3"
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="mb-2 w-full rounded-lg border p-3"
        />

        {erro && (
          <p className="mb-4 text-sm text-red-500">
            {erro}
          </p>
        )}

        <button
          onClick={fazerLogin}
          className="w-full rounded-lg bg-cyan-700 p-3 text-white hover:bg-cyan-800"
        >
          Entrar
        </button>

      </div>
    </div>
  );
}