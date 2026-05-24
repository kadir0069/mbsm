const icons = {
  wifi: (
    <path d="M8.5 16.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0ZM2 9.5 5 12.5M19 9.5 16 12.5M5.5 6.5 8.5 9.5M18.5 6.5 15.5 9.5M9 3.5 12 6.5M15 3.5 12 6.5" />
  ),
  shield: (
    <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
  ),
  building: (
    <path d="M5 20V8l7-4 7 4v12H5Zm2-2h2v-3H7v3Zm4 0h2v-5h-2v5Zm4 0h2v-7h-2v7Z" />
  ),
  server: (
    <path d="M5 6h14v4H5V6Zm0 6h14v4H5v-4Zm3 1.5h1v1H8v-1Zm0 6h1v1H8v-1Zm8-6h1v1h-1v-1Z" />
  ),
  network: (
    <path d="M12 4a4 4 0 0 0-4 4v1H6a2 2 0 0 0-2 2v3h4v-3H8v-1a4 4 0 0 1 8 0v1h-2v3h4v-3a2 2 0 0 0-2-2h-2V8a4 4 0 0 0-4-4Z" />
  ),
  camera: (
    <path d="M5 8h2l1-2h8l1 2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Zm7 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
  ),
  bolt: <path d="M13 2 5 14h6l-1 8 8-12h-6l1-8Z" />,
  headset: (
    <path d="M4 14v-2a8 8 0 0 1 16 0v2a3 3 0 0 1-3 3h-1v-4h2a6 6 0 0 0-12 0h2v4H7a3 3 0 0 1-3-3Zm4 3h8v3a4 4 0 0 1-8 0v-3Z" />
  ),
  tower: (
    <path d="M12 2 8 10h3v12h2V10h3L12 2Zm-6 18h12v2H6v-2Z" />
  ),
  sliders: (
    <path d="M6 4h12v2H6V4Zm0 5h8v2H6V9Zm0 5h10v2H6v-2Zm0 5h6v2H6v-2Z" />
  ),
  map: (
    <path d="M12 2C8.5 2 6 4.5 6 8c0 4.5 6 12 6 12s6-7.5 6-12c0-3.5-2.5-6-6-6Zm0 8.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
  ),
  lock: (
    <path d="M8 10V8a4 4 0 1 1 8 0v2h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1Zm2 0h4V8a2 2 0 1 0-4 0v2Z" />
  ),
};

export default function Icon({ name, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      {icons[name] || icons.wifi}
    </svg>
  );
}
