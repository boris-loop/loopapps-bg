export function HeroSection() {
  return (
    <section className="company-hero family-shell" aria-labelledby="hero-title">
      <h1 id="hero-title">
        Turn your ideas
        <br /> into <em>applications</em>
      </h1>
      <svg
        className="hero-loop"
        viewBox="-320 -232 640 464"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <g transform="rotate(-16)">
          {Array.from({ length: 34 }, (_, index) => {
            // Stagger the crossing and vary the radii to twist the ribbon.
            const t = index / 33;
            const x = 300 - 85 * t;
            const y = 158 - 68 * t;
            const z = 42 - 84 * t;
            return (
              <path
                key={index}
                d={`M ${-x} 0 C ${-x} ${-y * 1.55} -100 ${z - 132} 0 ${z}
            C 100 ${z + 132} ${x} ${y * 1.55} ${x} 0
            C ${x} ${-y * 1.55} 100 ${-z - 132} 0 ${-z}
            C -100 ${132 - z} ${-x} ${y * 1.55} ${-x} 0Z`}
              />
            );
          })}
        </g>
      </svg>
    </section>
  );
}
