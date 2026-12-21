// Line icons for the product links and the numbered steps (no icon package needed).
// They take the colour of the text around them.

const shapes = {
  // products
  gift: (
    <>
      <rect x="3.5" y="9" width="17" height="11.5" rx="1" />
      <path d="M2.5 9h19V6.5h-19zM12 6.5v14" />
      <path d="M12 6.5C10.5 3 7 2.6 6.6 4.6 6.2 6.5 9.5 6.5 12 6.5zM12 6.5c1.5-3.5 5-3.9 5.4-1.9.4 1.9-2.9 1.9-5.4 1.9z" />
    </>
  ),
  shirt: <path d="M8.5 3.5 3 6.5l2 4.5 2.8-1.3V20.5h8.4V9.7L19 11l2-4.5-5.5-3c-.6 1.6-1.9 2.6-3.5 2.6s-2.9-1-3.5-2.6z" />,
  photo: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="1.5" />
      <path d="m3 16 5-5 4 4 3-3 6 6" />
      <circle cx="15.5" cy="8.8" r="1.6" />
    </>
  ),
  fabric: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="1" />
      <path d="M3.5 13.5c4.5-.5 7.5-4.5 8.5-10M10 20.5c.5-4.5 4.5-7.5 10.5-7.5M12 3.5c2 2.6 5 3.8 8.5 3.5" />
    </>
  ),
  // steps
  idea: (
    <>
      <path d="M9 17.5h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.8 10.6c.6.6 1 1.4 1 2.4v1.5h5.6V16c0-1 .4-1.8 1-2.4A6 6 0 0 0 12 3z" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4V5z" />
      <path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" strokeWidth="2.4" />
    </>
  ),
  quote: (
    <>
      <path d="M6 2.5h8.5l4.5 4.5v14.5H6z" />
      <path d="M14.5 2.5V7H19M9 12h7M9 15.5h7M9 8.5h3" />
    </>
  ),
  design: (
    <>
      <path d="m4 20 1-4.5L16 4.5l3.5 3.5-11 11z" />
      <path d="m13.5 7 3.5 3.5M4 20h16" />
    </>
  ),
  approve: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.3 2.8 2.7L16.5 9.5" />
    </>
  ),
  make: (
    <>
      <path d="M3 20.5V11l5 3v-3l5 3V5.5h4l1.5 15z" />
      <path d="M2 20.5h20M7 17.5h2M12 17.5h2" />
    </>
  ),
  box: (
    <>
      <path d="m3 7.5 9-4 9 4v9l-9 4-9-4z" />
      <path d="m3 7.5 9 4 9-4M12 11.5v9M7.5 5.5l9 4" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 5.5h11.5v10.5H2.5zM14 9.5h4l3.5 3.5v3H14" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
    </>
  ),
  camera: (
    <>
      <path d="M3 8h3.5l2-2.5h7l2 2.5H21v11.5H3z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </>
  ),
  photoCheck: (
    <>
      <path d="M13 19.5H3v-15h18V12" />
      <path d="m3 16 5-5 4 4" />
      <circle cx="15.5" cy="8.8" r="1.6" />
      <path d="m15 18 2.2 2.2 4.3-4.4" />
    </>
  ),
  look: (
    <>
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

export function PictureIcon({ name, size = 28, ...props }) {
  const shape = shapes[name];
  if (!shape) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {shape}
    </svg>
  );
}

// One icon per product page
export const productIcon = { 'brand-gifts': 'gift', 'custom-printing': 'shirt', 'photo-magnets': 'photo', kinusaiga: 'fabric' };

// A step's icon comes from its name (Vietnamese or English), so it still fits when the steps are edited in Admin.
// The first match wins, so the more exact words come first.
const stepWords = [
  ['photoCheck', /duyet anh|approve the photo/],
  ['camera', /gui anh|send .*photo/],
  ['truck', /van don|approve the delivery|shipping/],
  ['look', /thanh pham|the result/],
  ['approve', /duyet thiet ke|approve the design/],
  ['idea', /y tuong|idea/],
  ['chat', /nhu cau|tell us|what you need/],
  ['quote', /de xuat|bao gia|proposal|quote/],
  ['design', /thiet ke|design/],
  ['approve', /duyet|approve|dong y/],
  ['make', /san xuat|production|make|in an|print/],
  ['box', /giao|nhan qua|deliver|receive|dong goi|pack/],
];
const fallback = ['chat', 'design', 'make', 'box'];

export function stepIcon(title, index) {
  const words = String(title)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase();
  return stepWords.find(([, test]) => test.test(words))?.[0] ?? fallback[index % fallback.length];
}
