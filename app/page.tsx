import type { Metadata } from "next";
import { FighterRoster } from "./fighter-roster";

export const metadata: Metadata = {
  title: "Tekken 8 Fighter Guides | NinoLive",
  description:
    "Find your fighter and explore Tekken 8 combo routes, wall setups, punishment and matchup drills on NinoLive.",
};

const sections = [
  {
    title: "Anna",
    href: "/anna",
    description:
      "Turn a crouch mix-up into a Hammer juggle, switch out of Tom and choose damage or debuff at the wall.",
  },
  {
    title: "Armor King",
    href: "/armor-king",
    description:
      "Loop crouch dash cancels, choose the right air throw and turn a blocked low into a Heat Dash stomp.",
  },
  {
    title: "Asuka",
    href: "/asuka",
    description:
      "Convert long whiffs, bank Naniwa Gusto and spot when a four-hit Tornado leaves room for Burst.",
  },
  {
    title: "Azucena",
    href: "/azucena",
    description:
      "Loop back turn into Libertador, time a pre-Tornado Burst and shorten your ender after seven hits.",
  },
  {
    title: "Claudio",
    href: "/claudio",
    description:
      "Choose the Starburst route, time Burst after the dash jab and shorten Claudio’s wall finish as the splat falls.",
  },
  {
    title: "Clive",
    href: "/clive",
    description:
      "Route Clive’s sword launch through Updraft, choose Phoenix Shift carry, spend Heat before Tornado and defend with his real punish ladder.",
  },
  {
    title: "Devil Jin",
    href: "/devil-jin",
    description:
      "Route electric and hellsweep launches, time Mourning Crow Heat Dash, and choose the wall finish by splat height.",
  },
  {
    title: "Nina",
    href: "/nina",
    description:
      "Run Nina’s Tornado combos, cancel SS.1 into crouch dash or Sway, spend Heat on wall-splat guns and pick the right punish for each opponent.",
  },
  {
    title: "Victor",
    href: "/victor",
    description:
      "Loop Victor’s Iai and Perfumer combos, time the Heat Burst after the Tornado, run stance mix-ups at the wall and pick the right punish for each opponent.",
  },
  {
    title: "Ling Xiaoyu",
    href: "/ling",
    description:
      "Route Xiaoyu’s launches into the Hypnotist ender, time the Heat Burst carry, run Phoenix and back-turn pressure and pick the right punish for each opponent.",
  },
  {
    title: "Bob",
    href: "/bob",
    description: "Pick up a rising launch, time the extra kick in Combination Zesty and turn Spinner Ball into a wall splat or a wake-up read.",
  },
  {
    title: "Alisa",
    href: "/alisa",
    description:
      "Route Alisa’s launches and Heat Dash, run chainsaw and boot pressure, and pick the right wall finish and punish for each opponent.",
  },
  {
    title: "Roger Jr.",
    href: "/roger",
    description: "Pick a launcher, time the Heat Burst and adapt to the wall. Explore Roger’s stance pressure, throw mix-ups and matchup drills.",
  },
  {
    title: "Shaheen",
    href: "/shaheen",
    description:
      "Cancel Stealth Step into rising kicks, turn a slide into pressure and choose between a Heat guard break and recoverable health removal.",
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
    title: "Law",
    href: "/law",
    description:
      "Time Law’s Dragon Sign transitions, route counter hits and choose the right wall finish or slide follow-up.",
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
  return <FighterRoster sections={visibleSections} />;
}
