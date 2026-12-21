import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行特急の最後尾車両（x=-2〜2, z=0〜14）。検札鋏 hasami、座席 seat3、網棚 amidana、連結扉 renketsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a3a");
  const wall = b.mat("#7a6a58");
  const ceil = b.mat("#3c3228");
  b.room("kt", [0, 0, 7.0], 4, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#16120e"), { locked: true, interactive: false });
  b.register("hasami", b.box("hasami", [0.3, 0.2, 0.1], [-1.6, 1.0, 3], b.mat("#c0c0c0")));
  b.register("seat3", b.box("seat3", [0.8, 0.9, 3.0], [1.4, 0.45, 6], b.mat("#6a2a2a")));
  b.register("amidana", b.box("amidana", [0.4, 0.3, 2.5], [-1.8, 1.8, 8], b.mat("#807060")));
  b.register("renketsu", b.box("renketsu", [1.0, 2.0, 0.1], [0, 1.0, 13.5], b.mat("#403028")));
  b.sign("kt-s", ["最後尾", "次は　終点"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e0c060", fg: "#201008" });
  b.lamp("kt", [0, 2.1999999999999997, 4.2], "#f0d8a0", 0.09, 6, true);
  b.lamp("kt", [0, 2.1999999999999997, 9.799999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku3", [-0.8, 0, 11.4], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku4", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
