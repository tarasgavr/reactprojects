import './SectionBackground.css';

function SectionBackground({ variant = 'top', children }) {
  return (
    <section className={`section-bg section-bg--${variant}`}>
      {children}
    </section>
  );
}

export default SectionBackground;