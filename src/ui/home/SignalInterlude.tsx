/** Separador gráfico entre la identidad de la emisora y la sección editorial. */
export function SignalInterlude() {
  return (
    <div className="signal-interlude" aria-hidden="true">
      <svg className="signal-interlude__art" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMid meet" focusable="false">
        <g className="signal-interlude__wave" fill="none" stroke="currentColor" strokeLinecap="round">
          <path strokeWidth="2" d="M0 110h365m710 0h365" />
          <path strokeWidth="5" d="M390 110h24m12-15v30m14-48v66m15-90v114m16-83v52m15-38v24m16-12h18m400 0h18m16-12v24m15-38v52m16-83v114m15-90v66m14-48v30m12-15h24" />
          <circle cx="720" cy="110" r="82" strokeWidth="2" />
          <circle cx="720" cy="110" r="70" strokeWidth="2" />
          <circle cx="720" cy="110" r="58" strokeWidth="2" />
          <circle cx="720" cy="110" r="46" strokeWidth="2" />
          <path strokeWidth="3" d="M580 69a145 145 0 0 1 280 0M580 151a145 145 0 0 0 280 0" />
        </g>
        <circle className="signal-interlude__center" cx="720" cy="110" r="28" />
        <circle fill="white" cx="720" cy="110" r="6" />
      </svg>
    </div>
  );
}
