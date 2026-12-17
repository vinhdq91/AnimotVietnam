// Small text helpers for headings typed in Admin.
// "Khác biệt. Đúng hẹn. *Hợp lý.*": words between stars are shown in italics.
export function withItalics(value) {
  return String(value)
    .split(/\*([^*]+)\*/)
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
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
