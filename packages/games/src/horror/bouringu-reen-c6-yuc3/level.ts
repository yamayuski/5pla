import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ボウリング場のレーン（x=-2.5〜2.5, z=0〜16）。ボールラック rakku, スコア卓 sukoa, レーンの機械 machine, 貸靴棚 kutsu, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a8a");
  const wall = b.mat("#7a6a9a");
  const ceil = b.mat("#3a2a40");
  b.room("bo", [0, 0, 8.0], 5, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030208"), { locked: true, interactive: false });
  b.register("rakku", b.box("rakku", [1.4, 0.8, 0.5], [-2.0, 0.4, 2.5], b.mat("#c04080")));
  b.register("sukoa", b.box("sukoa", [0.8, 0.9, 0.6], [1.8, 0.45, 5], b.mat("#404050")));
  b.register("machine", b.box("machine", [1.5, 1.4, 1.0], [0, 0.7, 11], b.mat("#606070")));
  b.register("kutsu", b.box("kutsu", [1.2, 1.0, 0.4], [-2.0, 0.5, 8], b.mat("#a05030")));
  b.sign("bo-s", ["レーン", "閉店作業中　お客様のご利用は　できません"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#c040a0", fg: "#101018" });
  b.lamp("bo", [0, 3.1999999999999997, 4.8], "#e0d0ff", 0.09, 6, true);
  b.lamp("bo", [0, 3.1999999999999997, 11.2], "#e0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bo-hito", [0.0, 0, 14.4], { ...fig, cloth: "#06040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bo-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
