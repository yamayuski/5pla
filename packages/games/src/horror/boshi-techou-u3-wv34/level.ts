import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 健診室（x=-2.5〜2.5, z=0〜9）。ベビースケール scale, 母子手帳 techou, おもちゃ箱 omocha, 身長計 shinchou, 待合への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8b8");
  const wall = b.mat("#e8d8c8");
  const ceil = b.mat("#907868");
  b.room("bt", [0, 0, 4.5], 5, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040303"), { locked: true, interactive: false });
  b.register("scale", b.box("scale", [0.8, 0.2, 0.5], [-1.5, 0.9, 2.5], b.mat("#e0e0e0")));
  b.register("techou", b.box("techou", [0.4, 0.1, 0.3], [1.5, 0.9, 4.0], b.mat("#e0b0b0")));
  b.register("omocha", b.box("omocha", [0.8, 0.5, 0.6], [-1.8, 0.25, 6.0], b.mat("#d0a040")));
  b.register("shinchou", b.box("shinchou", [0.3, 1.4, 0.3], [2.2, 0.7, 7.5], b.mat("#c0c0c0")));
  b.sign("bt-s", ["健診室", "乳幼児健診　本日の　受診者　０名"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#c07080", fg: "#fff8f0" });
  b.lamp("bt", [0, 2.5999999999999996, 2.6999999999999997], "#fff0e0", 0.09, 6, true);
  b.lamp("bt", [0, 2.5999999999999996, 6.3], "#fff0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bt-hito", [0.0, 0, 7.6], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bt-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
