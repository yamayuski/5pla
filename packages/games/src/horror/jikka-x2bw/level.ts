import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 実家の二階廊下（x=-1.1〜1.1, z=0〜14）。東側に襖の部屋 fusuma1〜fusuma3、西側に自分の部屋の戸、突き当たりがトイレ toilet。
 * 襖の隙間 gap1〜gap3 は切り替え表示。人影 peek は襖の隙間、end はトイレの前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a30");
  const wall = b.mat("#d0c4a0");
  const ceil = b.mat("#b8a888");
  b.room("hall", [0, 0, 7], 2.2, 14, 2.4, { floor, wall, ceiling: ceil }, ["n", "s"]);
  b.wallWithGap("end", "x", [0, 0, 14], 2.2, 2.4, [0.0, 0.8, 2.0], wall);
  b.wallWithGap("start", "x", [0, 0, 0], 2.2, 2.4, [0.0, 0.8, 2.0], wall);
  b.door("toilet-door", [-0.4, 0, 14], 0.8, 2.0, 0, b.mat("#e8e0d0"), { locked: false, interactive: false });
  b.sign("toilet", ["便所"], [0.4, 0.2], [0, 2.1, 13.95], 0, { bg: "#d8d0b8", fg: "#222", glow: 0.35 });
  b.sign("my-room", ["自分の部屋"], [0.5, 0.2], [0, 2.1, 0.05], Math.PI, { bg: "#d8d0b8", fg: "#222", glow: 0.35 });
  [3.5, 6.5, 9.5].forEach((z, i) => {
    b.box(`fusuma-${i + 1}`, [0.06, 2.0, 1.2], [1.07, 1.0, z], b.mat("#e8dcc0"), { collide: false });
    const g = b.box(`gap-${i + 1}`, [0.07, 1.9, 0.08], [1.06, 1.0, z], b.mat("#030303"), { collide: false });
    g.setEnabled(false);
    b.register(`gap-${i + 1}`, g);
    b.sign(`fs${i + 1}`, [["仏間", "客間", "物置"][i] ?? ""], [0.4, 0.18], [1.03, 2.05, z], Math.PI / 2, { bg: "#d8d0b8", fg: "#222", glow: 0.3 });
  });
  b.lamp("hall", [0, 2.2, 4], "#ffcc88", 0.18, 5, true).light.setEnabled(true);
  b.lamp("hall", [0, 2.2, 10], "#ffcc88", 0.18, 5, true);
  b.lamp("wc", [0, 2.2, 14.8], "#ffffff", 0.9, 4, true).light.setEnabled(false);
  b.room("wcroom", [0, 0, 15.4], 2.2, 2.8, 2.4, { floor: b.mat("#a8b4b0"), wall: b.mat("#d8e0dc"), ceiling: ceil }, ["s"]);
  const st = { skin: "#aeb0a8", cloth: "#d8d4c8", hair: "#050505", eyes: "#000000", height: 0.95, longHair: true };
  b.figure("peek", [0.7, 0, 6.5], st, false).rotation.y = Math.PI / 2 * 1 + Math.PI / 2 * 0;
  b.figure("end", [0, 0, 15.8], { ...st, cloth: "#c82020", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
