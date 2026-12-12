import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 坂道の途中の小さな祠（x=-3〜3, z=0〜14）。祠 hokora, 提灯掛け chouchin, 供え物 sonae, 石段 ishidan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3040");
  const wall = b.mat("#1c2030");
  const ceil = b.mat("#181a20");
  b.room("mb", [0, 0, 7.0], 6, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("hokora", b.box("hokora", [1.2, 1.4, 1.0], [-2.0, 0.7, 4], b.mat("#605850")));
  b.register("chouchin", b.box("chouchin", [0.1, 2.0, 0.1], [2.7, 1.0, 5.5], b.mat("#6a5030")));
  b.register("sonae", b.box("sonae", [0.6, 0.3, 0.6], [-2.2, 0.15, 9], b.mat("#a08060")));
  b.register("ishidan", b.box("ishidan", [1.6, 0.5, 0.8], [2.0, 0.25, 11], b.mat("#787870")));
  b.sign("mb-s", ["坂道", "送り火　十六日　午後八時"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#602820", fg: "#ffe0c0" });
  b.lamp("mb", [0, 4.8, 4.2], "#ffa860", 0.09, 6, true);
  b.lamp("mb", [0, 4.8, 9.799999999999999], "#ffa860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("okuri-hito", [1.6, 0, 11.6], { ...fig, cloth: "#181418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("okuri-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
