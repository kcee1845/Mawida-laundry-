import { CLIENTS } from '../data/mawidaData';

export function ClientLogoGrid() {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {CLIENTS.map((client) => (
        <li
          key={client.name}
          className={`border rounded-xl h-24 sm:h-28 flex items-center justify-center overflow-hidden transition-colors ${client.cardClass}`}
        >
          <img
            src={client.logoSrc}
            alt={client.name}
            title={client.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={client.imgClass}
          />
        </li>
      ))}
    </ul>
  );
}
