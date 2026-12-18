import Link from "next/link";

const sections = [
  {
    title: "Roger Jr.",
    href: "/roger",
    description: "Pick a launcher, time the Heat Burst and adapt to the wall. Explore Roger’s stance pressure, throw mix-ups and matchup drills.",
  },
  {
    title: "Steve",
    href: "/steve",
    description:
      "Confirm Steve’s counter hits, practise Flicker and Ducking cancels, and choose a wall finish or Lion Heart mix.",
  },
  {
    title: "Fahkumram",
    href: "/fahkumram",
    description:
      "Route Fahkumram’s launches, time the delayed kick, build Garuda Force and turn a blocked charge into Rama pressure.",
  },
  {
    title: "Dragunov",
    href: "/dragunov",
    description:
      "Convert Dragunov’s running counter hits, cancel Sneak for wall carry and turn a wall splat into Pigeon Roll pressure.",
  },
  {
    title: "Ling Xiaoyu",
    href: "/ling",
    description:
      "Study Ling Xiaoyu in Tekken 8 with AOP drills, Hypnotist and Rain Dance notes, matchup reminders, and embedded move clips.",
  },
  {
    title: "Feng Wei",
    href: "/feng",
    description:
      "Choose Feng’s launch, time the wall spike and bait a whiff with Kenpo. Practise the punish against each opponent.",
  },
  {
    title: "Kazuya",
    href: "/kazuya",
    description:
      "Pick an electric or Twin Pistons route, judge wall distance and run Kazuya’s wavedash mix after the knockdown.",
  },
  {
    title: "Alisa",
    href: "/alisa",
    description:
      "Study Alisa in Tekken 8 with destructive-form drills, boot mobility notes, matchup reminders, and embedded move clips.",
  },
  {
    title: "Law",
    href: "/law",
    description:
      "Study Marshall Law in Tekken 8 with dragon-sign drills, slide mix notes, matchup reminders, and embedded move clips.",
  },
  {
    title: "Victor",
    href: "/victor",
    description:
      "Study Victor in Tekken 8 with perfumer stance drills, iai flash notes, matchup reminders, and embedded move clips.",
  },
  {
    title: "Lars",
    href: "/lars",
    description:
      "Convert Blue Bolt and Ark Blast, switch stances and adjust Lars’s wall carry. Drill strings and punish windows by opponent.",
  },
  {
    title: "Bryan",
    href: "/bryan",
    description:
      "Pick a launcher or counter hit to see Bryan’s combo routes, Heat timing, wall carry, Snake Eyes finishes and Taunt traps.",
  },
  {
    title: "Secret Hitler",
    href: "/secret-hitler",
    description: "Open the Secret Hitler area.",
    hidden: true,
  },
  {
    title: "Halo",
    href: "/halo",
    description: "Open the Halo area.",
    hidden: true,
  },
];

const visibleSections = sections.filter((section) => !section.hidden);

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-10 sm:py-14">
      <section className="flex flex-1 flex-col justify-center">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-2xl shadow-slate-300/40 backdrop-blur sm:p-12">
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-sky-600">
            NinoLive
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:mt-6 sm:text-6xl">
            Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Pick a section below to open its page.
          </p>

          <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
            {visibleSections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="group rounded-2xl border border-slate-200 bg-slate-100/80 p-4 transition hover:border-sky-400/60 hover:bg-white sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-950 transition group-hover:text-sky-600">
                      {section.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {section.description}
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-500">
                    Open
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
