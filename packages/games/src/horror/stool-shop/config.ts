import type { HorrorConfig } from "@5pla/horror-kit/types";

export const config: HorrorConfig = {
  slug: "stool-shop",
  title: "腰掛け屋の夜",
  intro: [
    "夜の腰掛け屋。仕入帳と店内の腰掛けの数を照らし合わせる。",
  ],
  spawn: { position: [0, 1.6, 2], lookAt: [0, 1.6, 15] },
  fog: { color: [0.03, 0.025, 0.02], density: 0.03 },
  ambient: { intensity: 0.06, color: [0.7, 0.65, 0.55] },
  flashlight: {
    enabled: true,
    intensity: 0.8,
    angleDeg: 40,
    range: 12,
    color: [1, 0.95, 0.82],
  },
  walkSpeed: 0.1,
  droneLevel: 0.08,
  triggers: [
    {
      id: "timeout",
      when: { type: "time", at: 330 },
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
  ],
};
