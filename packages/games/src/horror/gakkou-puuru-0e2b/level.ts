import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校プール（x=-3〜3, z=0〜12）。ビート板 beeto、水質検査キット suishitsu、更衣室ロッカー locker5、飛び込み台 tobikomi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c5058");
  const wall = b.mat("#488088");
  const ceil = b.mat("#183038");
  b.room("gp", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060e10"), { locked: true, interactive: false });
  b.register("beeto", b.box("beeto", [0.5, 0.1, 0.8], [-2.4, 0.05, 3], b.mat("#e0e040")));
  b.register("suishitsu", b.box("suishitsu", [0.5, 0.3, 0.4], [2.4, 0.15, 4], b.mat("#c0c0c0")));
  b.register("locker5", b.box("locker5", [1.6, 1.6, 0.4], [-2.2, 0.8, 7], b.mat("#406080")));
  b.register("tobikomi", b.box("tobikomi", [0.8, 0.6, 0.8], [0, 0.3, 11], b.mat("#e0e0d0")));
  b.sign("gp-s", ["プール", "夜間　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2080c0", fg: "#ffffff" });
  b.lamp("gp", [0, 3.1999999999999997, 3.5999999999999996], "#80f0ff", 0.09, 6, true);
  b.lamp("gp", [0, 3.1999999999999997, 8.399999999999999], "#80f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito5", [0.4, 0, 9.4], { ...fig, cloth: "#a0c0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito6", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
