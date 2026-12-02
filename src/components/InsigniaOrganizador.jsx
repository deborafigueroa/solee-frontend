const NIVELES = {
  verificado: { texto: "✔ Verificado", fondo: "#e6f4ea", color: "#1e7e34" },
  consolidado: { texto: "Organizador consolidado", fondo: "#e8eaf6", color: "#3f51b5" },
  nuevo: { texto: "Organizador nuevo", fondo: "#fff3cd", color: "#997404" },
};

function InsigniaOrganizador({ organizador, mostrarNombre = false }) {
  if (!organizador) return null;
  const nivel = NIVELES[organizador.nivel] || NIVELES.nuevo;
  return (
    <span style={{ fontSize: "12px", display: "inline-flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
      {mostrarNombre && organizador.nombre && <span style={{ color: "#666" }}>Organiza {organizador.nombre}</span>}
      <span style={{ background: nivel.fondo, color: nivel.color, padding: "2px 10px", borderRadius: "12px", fontWeight: "bold" }}>
        {nivel.texto}
      </span>
    </span>
  );
}

export default InsigniaOrganizador;