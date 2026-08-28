import type { LucideIcon } from "lucide-react";
import {
  ShieldAlert,
  CircleDot,
  Eraser,
  Square,
  PaintBucket,
  Sparkles,
} from "lucide-react";

export type BodyworkArea = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const bodyworkAreas: BodyworkArea[] = [
  {
    title: "Accident Damage",
    description:
      "Panel and structural assessment after a collision, with repairs carried out to get the vehicle looking and functioning as it should.",
    icon: ShieldAlert,
  },
  {
    title: "Dent Repair",
    description:
      "Car park dents, door dings and minor panel damage assessed and repaired wherever the paint and panel condition allow.",
    icon: CircleDot,
  },
  {
    title: "Scratch Repair",
    description:
      "Key scratches, scuffs and clear-coat damage treated to restore the finish and protect the panel underneath.",
    icon: Eraser,
  },
  {
    title: "Bumper Repair",
    description:
      "Cracked, scuffed or misaligned bumpers repaired and refinished — one of the most common types of urban bodywork damage.",
    icon: Square,
  },
  {
    title: "Paintwork",
    description:
      "Colour-matched refinishing for repaired panels, faded paintwork and larger cosmetic restoration work.",
    icon: PaintBucket,
  },
  {
    title: "Cosmetic Repairs",
    description:
      "Trim, mirrors, door handles and general cosmetic wear tidied up so the vehicle presents properly again.",
    icon: Sparkles,
  },
];
