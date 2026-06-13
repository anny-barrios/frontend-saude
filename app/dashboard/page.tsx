export default function DashboardPage() {
  return (
    <div style={{
      fontFamily: "Arial",
      background: "linear-gradient(135deg, #fdf2f8, #eff6ff)",
      minHeight: "100vh"
    }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 24px",
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb"
      }}>
        <h2 style={{
          margin: 0,
          background: "linear-gradient(90deg, #ec4899, #3b82f6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          Dashboard - + Saúde
        </h2>

        <button style={{
          background: "linear-gradient(90deg, #ec4899, #3b82f6)",
          color: "#fff",
          border: "none",
          padding: "8px 14px",
          borderRadius: 8,
          cursor: "pointer"
        }}>
          Sair
        </button>
      </div>

      {/* CONTEÚDO */}
      <div style={{ padding: 24 }}>

        <p style={{ fontSize: 18, marginBottom: 20, color: "#6b7280" }}>
          Bem-vinda ao painel de monitoramento 🩺
        </p>

        {/* CARDS */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16
        }}>

          <div style={{
            background: "#fff",
            padding: 18,
            borderRadius: 12,
            borderLeft: "5px solid #ec4899",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
          }}>
            <p style={{ margin: 0, color: "#6b7280" }}>👥 Pacientes</p>
            <h2 style={{ marginTop: 8, color: "#ec4899" }}>120</h2>
          </div>

          <div style={{
            background: "#fff",
            padding: 18,
            borderRadius: 12,
            borderLeft: "5px solid #3b82f6",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
          }}>
            <p style={{ margin: 0, color: "#6b7280" }}>❤️ Batimentos</p>
            <h2 style={{ marginTop: 8, color: "#3b82f6" }}>72 bpm</h2>
          </div>

          <div style={{
            background: "#fff",
            padding: 18,
            borderRadius: 12,
            borderLeft: "5px solid #ec4899",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
          }}>
            <p style={{ margin: 0, color: "#6b7280" }}>🌡️ Temperatura</p>
            <h2 style={{ marginTop: 8, color: "#3b82f6" }}>36.5°C</h2>
          </div>

        </div>

        {/* GRAFICO */}
        <div style={{
          marginTop: 24,
          background: "#fff",
          padding: 18,
          borderRadius: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          height: 260,
          borderTop: "4px solid #ec4899"
        }}>
          <p style={{ margin: 0, color: "#6b7280" }}>
            📊 Monitoramento de Dados
          </p>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "85%",
            color: "#9ca3af"
          }}>
            Área reservada para gráficos
          </div>
        </div>

      </div>
    </div>
  );
}