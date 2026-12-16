import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 街外れの製本工房（x=-3〜3, z=0〜10）。裁断機 saidan, 綴じ台 tojidai, 革の束 kawa, 活版棚 kappan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#6a5a48");
  const ceil = b.mat("#3a2e20");
  b.room("sb", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("saidan", b.box("saidan", [1.2, 1.0, 0.8], [-1.8, 0.5, 3], b.mat("#505860")));
  b.register("tojidai", b.box("tojidai", [1.4, 0.9, 0.7], [1.6, 0.45, 4.5], b.mat("#6a4a2a")));
  b.register("kawa", b.box("kawa", [0.7, 0.5, 0.5], [-2.4, 0.25, 7], b.mat("#4a2a1a")));
  b.register("kappan", b.box("kappan", [1.2, 1.8, 0.4], [2.4, 0.9, 8.6], b.mat("#3a3028")));
  b.sign("sb-s", ["工房", "納期厳守　（綴じ終えた本は　開かないこと）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4a3820", fg: "#fff0d0" });
  b.lamp("sb", [0, 2.4, 3.0], "#ffe0b0", 0.09, 6, true);
  b.lamp("sb", [0, 2.4, 7.0], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sb-hito", [0.0, 0, 8.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sb-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
