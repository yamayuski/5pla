import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 民宿の大広間（x=-3〜3, z=0〜12）。あなたの膳 zen1、増える膳の列 zenretsu、宿帳 yadocho、床の間の掛け軸 kakejiku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a44");
  const wall = b.mat("#8c7a5c");
  const ceil = b.mat("#4a3e2c");
  b.room("mo", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201810"), { locked: true, interactive: false });
  b.register("zen1", b.box("zen1", [0.6, 0.3, 0.4], [0, 0.15, 3.5], b.mat("#402010")));
  b.register("zenretsu", b.box("zenretsu", [4.0, 0.3, 0.4], [0, 0.15, 7], b.mat("#402010")));
  b.register("yadocho", b.box("yadocho", [0.4, 0.05, 0.3], [-2.4, 0.5, 3], b.mat("#e8e0c8")));
  b.register("kakejiku", b.box("kakejiku", [0.8, 1.6, 0.04], [0, 1.4, 11.9], b.mat("#d8c8a0")));
  b.sign("mo-s", ["夕食　午後六時", "お布団は　各自で"], [0.8, 0.4], [-2.9, 1.8, 6], Math.PI/2, { bg: "#f0e4c8", fg: "#402818" });
  b.lamp("mo", [0, 2.3, 4], "#e0c090", 0.1, 6, true);
  b.lamp("mo", [0, 2.3, 9], "#d8b888", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("okami", [2.2, 0, 9.4], { ...fig, cloth: "#403028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku5", [0, 0, 11.0], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
