import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 温泉旅館の廊下（x=-1.8〜1.8, z=0〜14）。貸切風呂の札 fuda、障子戸 shoji、湯気の窓 yu、帳場 cho、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5238");
  const wall = b.mat("#a89070");
  const ceil = b.mat("#5a4630");
  b.room("ryo", [0, 0, 7.0], 3.6, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3.6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#503020"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [0.3, 0.4, 0.05], [-1.75, 1.4, 4], b.mat("#d8c8a0")));
  b.register("shoji", b.box("shoji", [0.05, 1.8, 1.0], [1.75, 0.9, 6], b.mat("#e8e0c8")));
  b.register("yu", b.box("yu", [0.05, 0.8, 0.8], [-1.75, 1.4, 9], b.mat("#c8d8e0")));
  b.register("cho", b.box("cho", [1.0, 1.0, 0.5], [0, 0.5, 13.4], b.mat("#4a3020")));
  b.sign("yu-s", ["貸切風呂", "使用中　三"], [0.8, 0.4], [0, 2.1, 12.9], Math.PI, { bg: "#201008", fg: "#ffd890" });
  b.lamp("ryo", [0, 2.4, 4], "#ffc880", 0.22, 7, true);
  b.lamp("ryo", [0, 2.4, 10], "#ffb870", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("okami", [1.2, 0, 8.5], { ...fig, cloth: "#5a3a4a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuuki", [0, 0, 13.0], { ...fig, cloth: "#c8d0d0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
