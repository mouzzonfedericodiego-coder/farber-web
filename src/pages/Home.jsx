import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section style={{ padding: "120px 80px" }}>
      <h1 style={{ fontSize: 56, maxWidth: 700 }}>
        Diseño que acompaña el trabajo real
      </h1>

      <p style={{ fontSize: 18, maxWidth: 520, marginTop: 24 }}>
        Mobiliario corporativo ergonómico y funcional para oficinas modernas.
      </p>

      <div style={{ marginTop: 40, display: "flex", gap: 16 }}>
        <Link to="/catalog" className="btn-primary">
          Ver catálogo
        </Link>

        <a
          href="https://wa.me/549XXXXXXXXXX"
          className="btn-secondary"
          target="_blank"
        >
          Solicitar presupuesto
        </a>
      </div>
    </section>
  );
}
