import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 民宿の二階廊下（x=-1.2〜1.2, z=0〜12）と大広間（x=-4〜4, z=12〜22）。
 * 大広間に座卓 table と座布団。お膳の看板 z1〜z5 を順に表示。奥に女将 okami。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#5a4430");
  const wall = b.mat("#c8b890");
  const tatami = b.mat("#8a8c58");
  const ceil = b.mat("#6a5a40");
  b.room("hall", [0, 0, 6], 2.4, 12, 2.5, { floor: wood, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("fusuma", "x", [0, 0, 12], 2.4, 2.5, [0, 1.0, 2.0], wall);
  b.door("fusuma-d", [-0.5, 0, 12], 1.0, 2.0, 0, b.mat("#d8d0b0"), { locked: false, interactive: false });
  b.room("dining", [0, 0, 17.5], 8, 11, 2.6, { floor: tatami, wall, ceiling: ceil }, ["s"]);
  b.box("table", [5, 0.4, 1.4], [0, 0.2, 18.5], b.mat("#3a2818"));
  for (let i = 0; i < 6; i++) {
    const x = -2.0 + i * 0.8;
    b.box(`zabuton-${i}`, [0.5, 0.06, 0.5], [x, 0.03, 17.3], b.mat("#6a2030"), { collide: false });
  }
  for (let i = 1; i <= 5; i++) {
    const s = b.sign(`z${i}`, [`お膳 ${i}`, "湯気"], [0.4, 0.2], [-2.0 + (i - 1) * 0.8 + 0.4, 0.55, 18.5], 0, { bg: "#d8c8a0", fg: "#331", glow: 0.35 });
    s.setEnabled(i === 1);
  }
  b.sign("dinner", ["夕食　七時", "お客様　お一人様"], [1.2, 0.4], [0, 1.6, 7], 0, { bg: "#d8c8a0", fg: "#331", glow: 0.1 });
  b.sign("fusuma-sign", ["大広間"], [0.5, 0.2], [0, 2.1, 11.9], 0, { bg: "#d8c8a0", fg: "#331", glow: 0.1 });
  b.lamp("din", [0, 2.4, 17], "#ffcc80", 0.6, 9, true);
  b.lamp("hall", [0, 2.3, 4], "#ffcc80", 0.4, 7, true);
  b.lamp("hall", [0, 2.3, 10], "#ffcc80", 0.4, 7, true);
  const g = { skin: "#c4c2b8", cloth: "#6a3a4a", hair: "#080808", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("okami", [0, 0, 22.0], { ...g, cloth: "#2a3a5a" }, false).rotation.y = Math.PI;
  b.figure("seat1", [-0.4, 0.05, 17.2], g, false).rotation.y = Math.PI;
  b.figure("seat2", [0.4, 0.05, 17.2], { ...g, longHair: false }, false).rotation.y = Math.PI;
  return {};
};
