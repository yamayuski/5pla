import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 雪の夜の学校の職員室と廊下。職員室（x=-5〜5, z=0〜12）、廊下（z=12〜26）、突き当たりの校長室 office。
 * 石油ストーブ stove-1〜stove-3（看板）、机と椅子 chair-1〜chair-5（箱）、灯油缶 can、人影 teacher1〜2、head（校長）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#e8e4d0");
  const desk = b.mat("#a89a78");
  const chair = b.mat("#4a5a7a");
  b.room("staff", [0, 0, 6], 10, 12, 2.8, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("sn", "x", [0, 0, 12], 10, 2.8, [0, 1.0, 2.1], wall);
  b.door("staff-door", [-0.5, 0, 12], 1.0, 2.1, 0, b.mat("#7a6a50"), { locked: false, interactive: false, open: true });
  b.room("hall", [0, 0, 19], 3, 14, 2.8, { floor: b.mat("#6a6a60"), wall, ceiling: ceil }, ["n", "s"]);
  b.wallWithGap("hn", "x", [0, 0, 26], 3, 2.8, [0, 0.9, 2.1], wall);
  b.door("office-door", [-0.45, 0, 26], 0.9, 2.1, 0, b.mat("#5a4a30"), { locked: true, interactive: false });
  b.room("office", [0, 0, 30], 6, 8, 2.8, { floor: b.mat("#6a4a3a"), wall, ceiling: ceil }, ["s"]);
  for (let i = 0; i < 5; i++) {
    const x = -3.5 + (i % 3) * 3.5;
    const z = 3 + Math.floor(i / 3) * 4;
    b.box("desk-" + (i + 1), [1.6, 0.75, 0.8], [x, 0.38, z], desk);
    const c = b.box("chair-" + (i + 1), [0.5, 0.5, 0.5], [x, 0.28, z - 0.9], chair, { collide: false });
    b.register("chair-" + (i + 1), c);
  }
  b.box("can", [0.3, 0.45, 0.3], [4, 0.23, 0.6], b.mat("#c83a2a"), { collide: false });
  [-3.5, 0, 3.5].forEach((x, i) => {
    b.box("stove-body-" + (i + 1), [0.5, 0.7, 0.5], [x, 0.35, 9.5], b.mat("#8a8a88"));
    b.sign("stove-" + (i + 1), ["給油", "ランプ　点灯"], [0.4, 0.25], [x, 0.9, 9.22], Math.PI, { bg: "#1a0a04", fg: "#ff8a40", glow: 0.7 });
  });
  b.sign("duty", ["宿直　一名　本日　あなた"], [1.4, 0.35], [0, 2.3, 0.12], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("window", ["雪　（窓）"], [2.0, 1.0], [4.95, 1.6, 6], -Math.PI / 2, { bg: "#0a1018", fg: "#6a7a8a", glow: 0.25 });
  b.sign("office-sign", ["校長室"], [0.8, 0.3], [0, 2.4, 25.9], Math.PI, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("staff", [-2, 2.6, 3], "#fff0d0", 0.45, 9, true);
  b.lamp("staff", [2, 2.6, 8], "#fff0d0", 0.45, 9, true);
  b.lamp("hall", [0, 2.6, 19], "#fff0d0", 0.35, 8, true);
  b.lamp("office", [0, 2.6, 30], "#ffd890", 0.4, 8, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#3a3a46", hair: "#060606", eyes: "#000000", height: 1.0 };
  const t1 = b.figure("teacher1", [-3.5, 0, 3], { ...fig }, false);
  t1.rotation.y = Math.PI;
  const t2 = b.figure("teacher2", [3.5, 0, 7], { ...fig, longHair: true }, false);
  t2.rotation.y = Math.PI;
  const h = b.figure("head", [0, 0, 32], { ...fig, cloth: "#2a2a2a" }, false);
  h.rotation.y = Math.PI;
  return {};
};
