import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 浜辺の海の家（x=-3〜3, z=0〜10）。ロッカー rokka, 浮き輪 ukiwa, 自販機 jihanki, シャワー室 shawa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#807868");
  const ceil = b.mat("#3a3428");
  b.room("um", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("rokka", b.box("rokka", [2.0, 1.8, 0.5], [-2.0, 0.9, 3.5], b.mat("#4880a0")));
  b.register("ukiwa", b.box("ukiwa", [0.8, 0.2, 0.8], [2.0, 0.1, 4.5], b.mat("#e04040")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [2.5, 0.9, 7], b.mat("#c04030")));
  b.register("shawa", b.box("shawa", [1.0, 2.2, 1.0], [-2.2, 1.1, 8.5], b.mat("#9090a0")));
  b.sign("um-s", ["海の家", "営業終了　（ロッカーの　忘れ物は　焼却します）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#504830", fg: "#fff0d0" });
  b.lamp("um", [0, 2.5999999999999996, 3.0], "#ffe8b0", 0.09, 6, true);
  b.lamp("um", [0, 2.5999999999999996, 7.0], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("um-hito", [0.0, 0, 8.7], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("um-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
