import s from './blocks.module.css';

// `n` is accepted for existing pages but no longer shown: numbered sections read as a template.
// eslint-disable-next-line no-unused-vars
export default function Section({ n, label, title, children, id }) {
  return (
    <section className={s.section} id={id}>
      <div className={s.sectionHead}>
        {label && <span className={s.sectionLabel}>{label}</span>}
      </div>
      {title && <h2 className={s.sectionTitle}>{title}</h2>}
      {children}
    </section>
  );
}

export function Prose({ children }) {
  return <div className={s.prose}>{children}</div>;
}
