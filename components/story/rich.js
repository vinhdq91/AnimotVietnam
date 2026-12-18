// Small text helpers for headings and text typed in Admin.
//   *words*   -> italics        ("Khác biệt. Đúng hẹn. *Hợp lý.*")
//   **words** -> highlighted    ("**13k/ ảnh (đã bao gồm VAT)**": bold, in the accent colour)
export function withItalics(value) {
  return String(value)
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/)
    .filter(Boolean)
    .map((part, i) => {
      if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
      return part;
    });
}

// Several lines (an array, or text with line breaks), each with italics, joined by line breaks.
export function richLines(value) {
  const lines = (Array.isArray(value) ? value : String(value).split('\n')).map((line) => line.trim()).filter(Boolean);
  return lines.map((line, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {withItalics(line)}
    </span>
  ));
}

// A short text: plain lines become paragraphs, lines starting with "- " become a bullet list.
export function richText(value) {
  const lines = String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const out = [];
  for (const line of lines) {
    const bullet = line.match(/^[-•]\s+(.*)$/);
    const last = out.at(-1);
    if (bullet) {
      if (last?.type === 'list') last.items.push(bullet[1]);
      else out.push({ type: 'list', items: [bullet[1]] });
    } else {
      out.push({ type: 'p', text: line });
    }
  }
  return out.map((part, i) =>
    part.type === 'list' ? (
      <ul key={i}>
        {part.items.map((item, k) => (
          <li key={k}>{withItalics(item)}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>{withItalics(part.text)}</p>
    ),
  );
}
