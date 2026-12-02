/** Nombres y fotografía identificados en el carrusel de holaestereo.com. */
export function Voices() {
  return (
    <section className="voices-strip" aria-labelledby="voices-title">
      <div className="voices-strip__heading">
        <p>Hola Estéreo · 106.7 FM</p>
        <h2 id="voices-title">Las voces que<br />te acompañan<span>.</span></h2>
      </div>
      <ul className="voices-strip__list">
        <li className="voice">
          <div className="voice__portrait voice__portrait--nanys">
            {/* Fotografía publicada junto a su nombre en la portada de la emisora. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://www.holaestereo.com/wp-content/uploads/2025/09/locutor2.png" alt="" loading="lazy" />
          </div>
          <div><h3>Nanys Patricia Meneses</h3><p>Una voz de Hola Estéreo</p></div>
        </li>
        <li className="voice">
          <div className="voice__portrait voice__portrait--initial" aria-hidden="true">C<span>G</span></div>
          <div><h3>Charly Gómez</h3><p>Una voz de Hola Estéreo</p></div>
        </li>
      </ul>
      <div className="voices-strip__end" aria-hidden="true"><span>●</span> Alegre y popular<br />Desde Santa Fe de Antioquia</div>
    </section>
  );
}
