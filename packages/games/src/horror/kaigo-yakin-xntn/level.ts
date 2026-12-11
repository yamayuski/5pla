import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 介護施設のナースステーション（x=-2.5〜2.5, z=0〜10）。コール盤 call3、利用者名簿 meibo5、薬ワゴン wagon、廊下の窓 mado11、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8b8");
  const wall = b.mat("#d8dcd0");
  const ceil = b.mat("#b0b8a8");
  b.room("ky", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#485048"), { locked: true, interactive: false });
  b.register("call3", b.box("call3", [0.9, 0.5, 0.1], [-2.4, 1.5, 4], b.mat("#d0d8d0")));
  b.register("meibo5", b.box("meibo5", [0.5, 0.05, 0.4], [0.3, 0.9, 3.5], b.mat("#f0e8d0")));
  b.register("wagon", b.box("wagon", [0.7, 0.9, 0.5], [2.0, 0.45, 6], b.mat("#a0a8a8")));
  b.register("mado11", b.box("mado11", [1.6, 1.0, 0.05], [0, 1.5, 9.85], b.mat("#243040")));
  b.sign("ky-s", ["ナースステーション", "夜間　静かに"], [0.9, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#e0ece0", fg: "#306040" });
  b.lamp("ky", [0, 2.4, 3], "#e8f0e0", 0.1, 5, true);
  b.lamp("ky", [0, 2.4, 7], "#e0e8d8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("riyousha", [1.8, 0, 8.6], { ...fig, cloth: "#e0d8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("riyousha2", [0, 0, 9.2], { ...fig, cloth: "#181414", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
