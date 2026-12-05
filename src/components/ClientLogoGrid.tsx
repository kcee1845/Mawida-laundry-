import { CLIENTS } from '../data/mawidaData';

export function ClientLogoGrid() {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-5 gap-4">
      {CLIENTS.map((client) => {
        const img = (
          <img
            src={client.logoSrc}
            alt={client.name}
            title={client.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={client.imgClass}
          />
        );

        return (
          <li
            key={client.name}
            className={`border rounded-xl h-24 sm:h-28 flex items-center justify-center overflow-hidden transition-colors last:col-span-2 last:sm:col-span-1 last:w-[calc(50%-0.5rem)] last:sm:w-full last:justify-self-center ${client.cardClass}`}
          >
            {client.websiteUrl ? (
              <a
                href={client.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${client.name} website (opens in a new tab)`}
                className="w-full h-full flex items-center justify-center focus-visible:outline-offset-[-3px]"
              >
                {img}
              </a>
            ) : (
              img
            )}
          </li>
        );
      })}
    </ul>
  );
}
