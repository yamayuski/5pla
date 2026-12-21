import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 遊園地のメリーゴーラウンド小屋（x=-3〜3, z=0〜10）。制御盤 seigyo、木馬 uma2、オルゴール orugoru、鏡の柱 kagami4、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a5a");
  const wall = b.mat("#8a6a7a");
  const ceil = b.mat("#4a3040");
  b.room("mg", [0, 0, 5.0], 6, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1018"), { locked: true, interactive: false });
  b.register("seigyo", b.box("seigyo", [0.8, 1.2, 0.4], [-2.5, 0.6, 3], b.mat("#505860")));
  b.register("uma2", b.box("uma2", [1.0, 1.2, 0.4], [1.2, 0.8, 5.5], b.mat("#e8e0d0")));
  b.register("orugoru", b.box("orugoru", [0.6, 0.5, 0.6], [-2.2, 0.25, 7], b.mat("#a07830")));
  b.register("kagami4", b.box("kagami4", [0.5, 2.4, 0.5], [2.4, 1.2, 8], b.mat("#a0b8c0")));
  b.sign("mg-s", ["メリーゴーラウンド", "整備中　運転禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e04080", fg: "#ffffff" });
  b.lamp("mg", [0, 3.0, 3.0], "#f0c8e0", 0.09, 6, true);
  b.lamp("mg", [0, 3.0, 7.0], "#f0c8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo2", [-1.6, 0, 8.4], { ...fig, cloth: "#e0c0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uma3", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
