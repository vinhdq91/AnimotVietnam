// Idea → Design → Make → Deliver
export default function HowWeWork({ t }) {
  return (
    <section className="hm-process" id="process">
      <div className="container">
        <header className="hm-head reveal">
          <h2 className="sb-caps">{t.title}</h2>
        </header>

        <ol className="hm-steps">
          {t.steps.map((step, i) => (
            <li key={step.title} className="reveal">
              <span className="hm-step-number" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
