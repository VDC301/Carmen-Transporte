const zones = [
  { name: "Laurel", region: "Maryland, Estados Unidos" },
  { name: "San Alejo", region: "La Unión, El Salvador" },
  { name: "La Unión", region: "El Salvador" }
];

export default function Home() {
  return (
    <>
      <header>
        <div className="shell nav">
          <a className="brand" href="#" aria-label="Carmen Transporte, inicio">
            <span className="brand-mark">CT</span>
            <span>CARMEN <small>TRANSPORTE</small></span>
          </a>
          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#servicios">Servicios</a><a href="#zonas">Zonas</a><a href="#como-funciona">Cómo funciona</a>
          </nav>
          <div className="nav-actions"><a className="btn" href="/ingresar">Iniciar sesión</a><a className="btn primary" href="/registro">Crear cuenta <span aria-hidden="true">↗</span></a></div>
        </div>
      </header>
      <main>
        <section className="shell hero">
          <div>
            <div className="eyebrow">Movilidad y entregas</div>
            <h1>Tu camino.<br/><span>Nuestro compromiso.</span></h1>
            <p className="lead">Una forma sencilla de solicitar transporte de pasajeros o enviar encomiendas. Consulta el servicio, conoce el precio y mantente al tanto de cada paso.</p>
            <div className="hero-buttons"><a className="btn primary" href="#servicios">Explorar servicios <span aria-hidden="true">→</span></a><a className="btn" href="#zonas">Ver zonas de servicio</a></div>
            <div className="notice">Vista previa inicial. Las solicitudes, cuentas y asignaciones todavía no están conectadas a un sistema operativo real.</div>
          </div>
          <div className="hero-card" aria-label="Conectamos tu destino: transporte y entregas">
            <div className="eyebrow">Conectamos tu destino</div>
            <div className="route-art real-scene" aria-label="Escena de carretera con ciudad, árboles y automóvil"><div className="scene-sky"/><div className="scene-sun"/><div className="scene-city"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="scene-trees"/><div className="scene-road"><i className="lane lane-a"/><i className="lane lane-b"/><i className="lane lane-c"/></div><span className="vehicle" aria-hidden="true"><i className="car-window"/><i className="car-wheel front"/><i className="car-wheel rear"/></span><span className="route-label start">Punto de recogida</span><span className="route-label end">Destino</span><i className="pin one"/><i className="pin two"/></div>
            <div className="card-foot"><div><strong>De origen a destino</strong><br/><span>Pasajeros · Encomiendas · Logística</span></div><span>CT / 01</span></div>
          </div>
        </section>
        <section className="shell section" id="servicios">
          <div className="section-head"><div><div className="eyebrow">Nuestros servicios</div><h2>¿Qué necesitas hoy?</h2></div><p className="section-copy">Dos opciones en una misma plataforma, con una experiencia clara para clientes y conductores.</p></div>
          <div className="services">
            <article className="service"><div><div className="service-icon" aria-hidden="true">↗</div><h3>Transporte de pasajeros</h3><p>Solicita un traslado, indica dónde te recogemos y hacia dónde vas. Podrás consultar el precio antes de confirmar.</p></div><a className="text-link" href="#acceso">Próximamente · Solicitar viaje →</a></article>
            <article className="service"><div><div className="service-icon" aria-hidden="true">▱</div><h3>Encomiendas y logística</h3><p>Organiza la recogida y entrega de tus paquetes, con información del envío y seguimiento de su estado.</p></div><a className="text-link" href="#acceso">Próximamente · Enviar encomienda →</a></article>
          </div>
        </section>
        <section className="shell section" id="zonas">
          <div className="section-head"><div><div className="eyebrow">Cobertura inicial</div><h2>Presencia en dos países</h2></div><p className="section-copy">Estas son las localidades definidas para comenzar a organizar la operación. La disponibilidad de cada ruta deberá confirmarse antes de aceptar solicitudes.</p></div>
          <div className="zones">{zones.map((zone) => <div className="zone" key={zone.name}><strong>{zone.name}</strong><span>{zone.region}</span></div>)}</div>
        </section>
        <section className="shell section" id="como-funciona">
          <div className="eyebrow">Una experiencia transparente</div><h2>Un proceso sencillo.</h2>
          <div className="steps">
            <div className="step"><b>01 / SOLICITA</b><h3>Indica los detalles</h3><p>Comparte origen, destino y los datos necesarios para el servicio.</p></div>
            <div className="step"><b>02 / REVISA</b><h3>Conoce el precio</h3><p>El importe se mostrará antes de que confirmes tu solicitud.</p></div>
            <div className="step"><b>03 / CONFIRMA</b><h3>Sigue el servicio</h3><p>Consulta la asignación y el estado desde tu cuenta cuando la plataforma esté habilitada.</p></div>
          </div>
        </section>
        <section className="shell section" id="acceso">
          <div className="service"><div className="eyebrow">Acceso a la plataforma</div><h2>Clientes, conductores y administración.</h2><p className="section-copy">El acceso con cuenta ya está disponible en esta vista previa. La solicitud de viajes y encomiendas y los paneles operativos se habilitarán en etapas posteriores. Las solicitudes para trabajar como conductor requieren aprobación de Carmen.</p><div className="hero-buttons"><a className="btn primary" href="/registro">Crear cuenta de cliente →</a><a className="btn" href="/ingresar">Iniciar sesión</a><a className="btn" href="/ingresar">Acceso de conductores</a></div></div>
        </section>
      </main>
      <footer><div className="shell footer-inner"><span>© {new Date().getFullYear()} Carmen Transporte</span><span>Movilidad y entregas, con claridad en cada paso.</span></div></footer>
    </>
  );
}