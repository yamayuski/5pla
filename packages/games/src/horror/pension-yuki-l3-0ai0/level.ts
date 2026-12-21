import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ペンションの談話室（x=-3〜3, z=0〜11）。暖炉 danro, 宿帳 yadochou, 掛け時計 tokei, 窓 mado, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a30");
  const wall = b.mat("#7a5a40");
  const ceil = b.mat("#2a1a0c");
  b.room("py", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("danro", b.box("danro", [1.6, 1.4, 0.6], [-2.2, 0.7, 2.5], b.mat("#605040")));
  b.register("yadochou", b.box("yadochou", [0.6, 0.1, 0.4], [1.5, 0.9, 5], b.mat("#c0a070")));
  b.register("tokei", b.box("tokei", [0.5, 0.7, 0.2], [-2.9, 1.8, 7], b.mat("#503010")));
  b.register("mado", b.box("mado", [0.1, 1.2, 1.6], [2.9, 1.4, 9], b.mat("#a0b0c0")));
  b.sign("py-s", ["談話室", "チェックアウトは　十時まで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#fff0d0" });
  b.lamp("py", [0, 2.8, 3.3], "#ffb868", 0.09, 6, true);
  b.lamp("py", [0, 2.8, 7.699999999999999], "#ffb868", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("py-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("py-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
