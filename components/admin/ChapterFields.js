import { languages, toFormText } from '../../lib/admin/fields';

function Field({ field, name, value }) {
  if (field.type === 'steps') {
    return Array.from({ length: field.count }, (_, i) => (
      <div key={i} className="admin-step">
        <label className="admin-field">
          <span>Step {i + 1}</span>
          <input name={`${name}.${i}.title`} defaultValue={value?.[i]?.title ?? ''} required />
        </label>
        <label className="admin-field">
          <span>Text</span>
          <textarea name={`${name}.${i}.text`} defaultValue={value?.[i]?.text ?? ''} rows={3} required />
        </label>
      </div>
    ));
  }

  const text = toFormText(field, value);
  const rows = { lines: 2, textarea: 4, paragraphs: 12, items: 14 }[field.type];
  return (
    <label className="admin-field">
      <span>{field.label}</span>
      {rows ? (
        <textarea name={name} defaultValue={text} rows={rows} required={!field.optional} />
      ) : (
        <input name={name} defaultValue={text} required={!field.optional} />
      )}
    </label>
  );
}

// Vietnamese and English side by side. `chapter` is anything with a list of `fields`.
// Fields marked `advanced` are drawn apart, under "More settings".
export default function ChapterFields({ chapter, row, advanced = false }) {
  const fields = chapter.fields.filter((field) => Boolean(field.advanced) === advanced);
  if (!fields.length) return null;

  return (
    <div className="admin-languages">
      {languages.map(({ code, name }) => (
        <fieldset key={code} lang={code}>
          <legend>{name}</legend>
          {fields.map((field) => (
            <Field key={field.name} field={field} name={`${code}.${field.name}`} value={row[`content_${code}`]?.[field.name]} />
          ))}
        </fieldset>
      ))}
    </div>
  );
}
