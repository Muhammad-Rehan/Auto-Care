import type { LucideIcon } from "lucide-react";
import {
  Disc3,
  Cog,
  Gauge,
  Waves,
  Wind,
  Zap,
  ScanLine,
  Wrench,
} from "lucide-react";

export type RepairCategory = {
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  href?: string;
};

export const repairCategories: RepairCategory[] = [
  {
    title: "Brake Repairs",
    description:
      "Pads, discs, calipers, fluid and handbrake issues diagnosed and repaired.",
    points: ["Squealing or grinding", "Spongy pedal", "Steering shudder"],
    icon: Disc3,
    href: "/services/brake-repair",
  },
  {
    title: "Engine Repairs",
    description:
      "Misfires, overheating, oil leaks, timing components and performance issues.",
    points: ["Rough running", "Overheating", "Oil or coolant loss"],
    icon: Cog,
  },
  {
    title: "Clutch Repairs",
    description:
      "Clutch slipping, heavy pedal feel, juddering pull-away and gear selection problems.",
    points: ["Slipping under load", "High biting point", "Judder when pulling away"],
    icon: Gauge,
  },
  {
    title: "Suspension & Steering",
    description:
      "Shock absorbers, springs, bushes, ball joints and steering component wear.",
    points: ["Knocking over bumps", "Excessive bouncing", "Uneven tyre wear"],
    icon: Waves,
  },
  {
    title: "Exhaust Repairs",
    description:
      "Exhaust leaks, blowing joints, mounts, catalytic converter and DPF related faults.",
    points: ["Loud exhaust noise", "Rattling underneath", "Failed emissions"],
    icon: Wind,
  },
  {
    title: "Electrical Repairs",
    description:
      "Battery, alternator, starter motor, lighting, sensors and wiring faults.",
    points: ["Flat battery", "Flickering lights", "Slow starting"],
    icon: Zap,
    href: "/services/car-electrics",
  },
  {
    title: "Diagnostics",
    description:
      "Fault code reading and investigation to get to the cause of a warning light.",
    points: ["Engine management light", "Limp mode", "Intermittent faults"],
    icon: ScanLine,
    href: "/services/vehicle-diagnostics",
  },
  {
    title: "General Mechanical Repairs",
    description:
      "Everything else — bearings, belts, mounts, cooling systems and general wear.",
    points: ["Unusual noises", "Vibrations", "Fluid leaks"],
    icon: Wrench,
  },
];
