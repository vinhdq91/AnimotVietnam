// Chapter 4: Idea → Design → Make → Deliver
export default function HowWeWork({ t }) {
  return (
    <section className="section process" id="process">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker">{t.label}</p>
          <h2 className="section-title">{t.title}</h2>
        </header>

        <ol className="process-steps">
          {t.steps.map((step, i) => (
            <li key={step.title} className="process-step reveal">
              <span className="process-number">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}