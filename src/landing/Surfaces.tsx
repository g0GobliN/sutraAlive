import { useEffect, useState } from "react";
import { Retro } from "../components/Retro";
import { CLIENTS, DOCS_LINKS, type Client } from "../data";
import { SPRITE_SURFACES } from "../sprites";

const PER_PAGE = 3;
const PAGE_MS = 5000;
const SLOT_MS = 600;

const TARGETS: Client[] = CLIENTS.filter((client) => client.automatic);

const PAGES: Client[][] = [];
for (let index = 0; index < TARGETS.length; index += PER_PAGE) {
  PAGES.push(TARGETS.slice(index, index + PER_PAGE));
}

export function Surfaces() {
  const [page, setPage] = useState(0);
  // the cards on screen: a slot only changes when its replacement is ready,
  // so nothing is pulled before the next target takes its place
  const [slots, setSlots] = useState<Client[]>(PAGES[0]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPage((current) => (current + 1) % PAGES.length);
    }, PAGE_MS);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const swaps = PAGES[page].map((client, index) =>
      window.setTimeout(() => {
        setSlots((current) => {
          const next = [...current];
          next[index] = client;
          return next;
        });
      }, index * SLOT_MS),
    );

    return () => swaps.forEach((swap) => window.clearTimeout(swap));
  }, [page]);

  return (
    <section className="sec" id="surfaces" aria-labelledby="surfaces-title">
      <div className="shell">
        <div className="sec__title">
          <h2 id="surfaces-title">Install targets</h2>
          <Glyph />
        </div>

        <p className="sec__intro">
          Available across the agents you already run. Automatic means the host replaces the result
          before the model reads it — MCP registration alone is an explicit tool, not interception.
        </p>

        <div className="surfaces">
          {slots.map((client, index) => (
            <article className="surface" key={`${index}-${client.id}`}>
              <span className="surface__meta">{client.tier}</span>
              <h3>{client.name}</h3>
              <p title={client.mechanism}>{client.mechanism}</p>
              <code>{client.install}</code>
              <a href={client.docs}>install notes ↗</a>
            </article>
          ))}
        </div>

        <div className="surfaces__art">
          <Retro
            sprite={SPRITE_SURFACES}
            title="the surfaces"
            meta="six automatic paths, one core"
            note="Every adapter hands its finished result to the same core. Verification and limits live in the docs."
            seed="surfaces"
          />
        </div>

        <div className="sec__intro">
          <a className="surface__meta" href={DOCS_LINKS.integrations}>
            full integration matrix <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Glyph() {
  return (
    <svg className="sec__glyph" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M2 14h4v8H2zM9 9h4v13H9zM16 8h4v14h-4zM16 2h4v3h-4z" />
    </svg>
  );
}
