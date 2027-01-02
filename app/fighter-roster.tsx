"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

type Guide = { title: string; href: string; description: string };
type Preferences = { favourites: string[]; list: boolean; dark: boolean };
const defaults: Preferences = { favourites: [], list: false, dark: false };
const storageKey = "ninolive:roster";

function readPreferences(): Preferences {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return {
      favourites: Array.isArray(stored.favourites)
        ? stored.favourites.filter(
            (value: unknown) => typeof value === "string",
          )
        : [],
      list: stored.list === true,
      dark: stored.dark === true,
    };
  } catch {
    return defaults;
  }
}

const aliases: Record<string, string> = {
  anna: "Anna Williams",
  "armor-king": "Armour King AK ArmorKing",
  asuka: "Asuka Kazama",
  azucena: "Azucena Milagros Ortiz Castillo",
  alisa: "Alisa Bosconovitch",
  bob: "Robert Richards",
  bryan: "Bryan Fury",
  claudio: "Claudio Serafino",
  clive: "Clive Rosfield Final Fantasy XVI",
  "devil-jin": "Devil Jin Kazama DJ DVJ Mishima",
  dragunov: "Sergei Dragunov",
  kazuya: "Kazuya Mishima",
  lars: "Lars Alexandersson",
  ling: "Xiaoyu Xiao Ling",
  law: "Marshall Law",
  nina: "Nina Williams",
  steve: "Steve Fox",
  victor: "Victor Chevalier",
};

const paths = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="M16 16l5 5" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
  moon: <path d="M20.8 14.2A9 9 0 0 1 9.8 3.1a9 9 0 1 0 11 11.1Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </>
  ),
  star: (
    <path d="m12 2.7 2.86 5.82 6.43.94-4.65 4.53 1.1 6.4L12 17.37 6.26 20.4l1.1-6.4-4.65-4.54 6.43-.94L12 2.7Z" />
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.3" />
      <rect x="14" y="3" width="7" height="7" rx="1.3" />
      <rect x="3" y="14" width="7" height="7" rx="1.3" />
      <rect x="14" y="14" width="7" height="7" rx="1.3" />
    </>
  ),
  list: <path d="M3 5h1M3 12h1M3 19h1M8 5h13M8 12h13M8 19h13" />,
};
function Icon({
  name,
  size = 20,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.art} aria-hidden="true">
        <div className={styles.slash} />
        <Image
          src="/fighters/kazuya-hero.webp"
          width={854}
          height={1005}
          unoptimized
          preload
          alt=""
          draggable={false}
        />
      </div>
      <div className={styles.copy}>
        <p className={styles.season}>
          <i aria-hidden="true" />
          Tekken 8 <span>Season 03</span>
        </p>
        <h1>
          Fighter <em>Guides</em>
        </h1>
        <p className={styles.summary}>
          Combo routes, wall setups, punishment and matchup drills.
        </p>
      </div>
    </div>
  );
}

function Fighter({
  guide,
  saved,
  onSave,
}: {
  guide: Guide;
  saved: boolean;
  onSave: () => void;
}) {
  const slug = guide.href.slice(1);
  const wide = slug === "roger" || slug === "fahkumram";
  const winged = slug === "devil-jin";
  return (
    <li className={styles.fighter} data-fighter={slug}>
      <Link
        href={guide.href}
        prefetch={false}
        className={styles.link}
        aria-label={guide.title + " guide"}
      >
        <span className={styles.portrait}>
          <Image
            src={"/fighters/" + slug + ".webp"}
            width={winged ? 620 : wide ? 720 : 480}
            height={winged ? 421 : wide ? 847 : 530}
            unoptimized
            alt=""
            draggable={false}
          />
        </span>
        <h2>{guide.title}</h2>
        <span className={styles.description}>{guide.description}</span>
        <span className={styles.open}>
          View guide <Icon name="arrow" size={17} />
        </span>
      </Link>
      <button
        className={styles.star}
        type="button"
        aria-pressed={saved}
        aria-label={
          saved
            ? "Remove " + guide.title + " from favourites"
            : "Add " + guide.title + " to favourites"
        }
        onClick={onSave}
      >
        <Icon name="star" />
      </button>
    </li>
  );
}

export function FighterRoster({ sections }: { sections: Guide[] }) {
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [preferences, setPreferences] = useState(defaults);
  const { favourites, list, dark } = preferences;
  const search = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const restore = (event?: StorageEvent) => {
      if (!event?.key || event.key === storageKey)
        setPreferences(readPreferences());
    };
    const frame = requestAnimationFrame(() => restore());
    function shortcut(event: KeyboardEvent) {
      if (
        event.key !== "/" ||
        event.altKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.target instanceof HTMLInputElement
      )
        return;
      event.preventDefault();
      search.current?.focus();
    }
    window.addEventListener("keydown", shortcut);
    window.addEventListener("storage", restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("storage", restore);
    };
  }, []);

  function update(change: Partial<Preferences>) {
    const next = { ...preferences, ...change };
    setPreferences(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Keep controls usable when browser storage is disabled.
    }
  }
  function clearSearch() {
    setQuery("");
    search.current?.focus();
  }

  const tools = sections.filter((s) => s.href === "/combos");
  const fighters = sections
    .filter((s) => s.href !== "/combos")
    .sort((a, b) => a.title.localeCompare(b.title, "en"));
  const saved = fighters.filter((s) => favourites.includes(s.href));
  const term = query.trim().toLowerCase();
  const results = (savedOnly ? saved : fighters).filter(({ title, href }) =>
    (title + " " + (aliases[href.slice(1)] || "")).toLowerCase().includes(term),
  );
  const emptySaved = savedOnly && !saved.length;

  return (
    <div className={styles.home} data-dark={dark}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="NinoLive home"
            onClick={() => {
              setQuery("");
              setSavedOnly(false);
            }}
          >
            <svg viewBox="0 0 42 32" aria-hidden="true">
              <path
                fill="currentColor"
                d="M0 30 9 2h9l9 16 5-16h10l-9 28h-9l-9-16-5 16z"
              />
            </svg>
            <span>
              Nino<b>Live</b>
            </span>
          </Link>
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className={styles.tool}>
              {t.title}
            </Link>
          ))}
          <div className={styles.search} role="search">
            <Icon name="search" size={18} />
            <input
              type="search"
              ref={search}
              placeholder="Search fighters"
              aria-label="Search fighters"
              aria-keyshortcuts="/"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === "Enter" && results.length === 1) {
                  e.preventDefault();
                  router.push(results[0].href);
                }
                if (e.key === "Escape") {
                  e.preventDefault();
                  if (query) clearSearch();
                  else e.currentTarget.blur();
                }
              }}
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={clearSearch}
              >
                <Icon name="close" size={18} />
              </button>
            ) : (
              <kbd aria-hidden="true">/</kbd>
            )}
          </div>
          <button
            className={styles.theme}
            type="button"
            aria-label={dark ? "Use light mode" : "Use dark mode"}
            onClick={() => update({ dark: !dark })}
          >
            <Icon name={dark ? "sun" : "moon"} />
          </button>
        </div>
      </header>

      <main className={styles.inner}>
        <Hero />
        <div className={styles.toolbar}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter guides"
          >
            <button
              type="button"
              aria-pressed={!savedOnly}
              onClick={() => setSavedOnly(false)}
            >
              All fighters <span>{fighters.length}</span>
            </button>
            <button
              type="button"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly(true)}
            >
              <Icon name="star" size={17} /> Favourites{" "}
              <span>{saved.length}</span>
            </button>
          </div>
          <div className={styles.views} role="group" aria-label="Layout">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={!list}
              onClick={() => update({ list: false })}
            >
              <Icon name="grid" size={18} />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={list}
              onClick={() => update({ list: true })}
            >
              <Icon name="list" size={18} />
            </button>
          </div>
        </div>
        <div className="sr-only" role="status">
          {results.length} {savedOnly ? "favourite " : ""}
          {results.length === 1 ? "fighter" : "fighters"} shown
        </div>
        {results.length ? (
          <ul
            className={list ? styles.list : styles.grid}
            aria-label="Fighter guides"
          >
            {results.map((guide) => {
              const active = favourites.includes(guide.href);
              return (
                <Fighter
                  key={guide.href}
                  guide={guide}
                  saved={active}
                  onSave={() =>
                    update({
                      favourites: active
                        ? favourites.filter((f) => f !== guide.href)
                        : [...favourites, guide.href],
                    })
                  }
                />
              );
            })}
          </ul>
        ) : (
          <div className={styles.empty}>
            <Icon name={emptySaved ? "star" : "search"} size={32} />
            <h2>
              {emptySaved
                ? "No favourites yet"
                : savedOnly
                  ? "No matching favourites"
                  : "No fighters found"}
            </h2>
            <p>
              {emptySaved
                ? "Star a fighter to save their guide on this browser."
                : "Try another name or browse all fighters."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSavedOnly(false);
                setQuery("");
              }}
            >
              Show all fighters <Icon name="arrow" size={17} />
            </button>
          </div>
        )}
      </main>
      <footer className={styles.inner}>
        <span>NinoLive</span>
        <a href="https://en.bandainamcoent.eu/tekken/tekken-8/characters">
          Fighter artwork © Bandai Namco Entertainment Inc.
        </a>
      </footer>
    </div>
  );
}
