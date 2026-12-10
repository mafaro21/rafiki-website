const paths = {
  person: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  people: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-3.9 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M17 3.1a4 4 0 0 1 0 7.8",
  briefcase: "M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M3 12a21 21 0 0 0 18 0 M12 13v2 M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
  growth: "m3 17 6-6 4 4 7-8 m-5 0h5v5 M3 21h18",
  wallet: "M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h13a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V7 M21 13h-5a2 2 0 0 0 0 4h5",
  plant: "M12 22v-8 M12 16v-5A7 7 0 0 0 5 4H3v3a7 7 0 0 0 7 7h2 M12 11a6 6 0 0 1 6-6h3v2a7 7 0 0 1-7 7h-2",
  planning: "M4 19h16 M7 16v-4 M12 16V8 M17 16V4 M5 5h4",
  target: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  compass: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z m-6-4-2.5 5.5L8 16l2.5-5.5Z",
  mail: "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z m0 0 8.1 5.4a1.6 1.6 0 0 0 1.8 0L21 7",
  phone: "M21 16.6v3a2 2 0 0 1-2.2 2A17 17 0 0 1 2.4 5.2 2 2 0 0 1 4.4 3h3a2 2 0 0 1 2 1.7l.6 2.7a2 2 0 0 1-.5 2.1l-1.3 1.3a13 13 0 0 0 5 5l1.3-1.3a2 2 0 0 1 2.1-.5l2.7.6a2 2 0 0 1 1.7 2Z",
} as const;

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="site-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
