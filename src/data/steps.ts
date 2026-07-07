/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import iconCamera from "../../assets/icons/livestream.svg";
import iconPlan from "../../assets/icons/logo_hms_new 1.svg";
import iconSensor from "../../assets/icons/icon2.svg";
import iconProtection from "../../assets/icons/icon1.svg";
import { Step } from "../types/bundle";

export const steps: Step[] = [
  {
    id: 1,
    title: "Choose your cameras",
    description: "Select your high-definition security cameras.",
    category: "camera",
    icon: iconCamera,
  },
  {
    id: 2,
    title: "Choose your plan",
    description: "Select a professional monitoring or cloud recording plan.",
    category: "plan",
    icon: iconPlan,
  },
  {
    id: 3,
    title: "Choose your sensors",
    description: "Select smart motion sensors, entry sensors, and hubs.",
    category: "sensor",
    icon: iconSensor,
  },
  {
    id: 4,
    title: "Add extra protection",
    description:
      "Add essential accessories like high-capacity microSD cards and mounts.",
    category: "protection",
    icon: iconProtection,
  },
];
