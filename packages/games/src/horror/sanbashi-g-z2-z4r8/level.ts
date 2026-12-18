import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海に突き出た桟橋（x=-1.5〜1.5, z=0〜14）。竿立て saodate, クーラーボックス cooler, 桟橋の灯 tou, 係留杭 kui, 陸側の戻り道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403c38");
  const wall = b.mat("#4a4640");
  const ceil = b.mat("#14110e");
  b.room("sg", [0, 0, 7.0], 3, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("saodate", b.box("saodate", [0.2, 1.0, 0.8], [-1.2, 0.5, 3], b.mat("#505048")));
  b.register("cooler", b.box("cooler", [0.7, 0.5, 0.5], [1.0, 0.25, 5], b.mat("#406080")));
  b.register("tou", b.box("tou", [0.2, 2.0, 0.2], [-1.3, 1.0, 8], b.mat("#605848")));
  b.register("kui", b.box("kui", [0.3, 0.8, 0.3], [1.2, 0.4, 11], b.mat("#403828")));
  b.sign("sg-s", ["桟橋", "夜釣り　三本目の竿には　触れるな"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#202830", fg: "#c0d8e8" });
  b.lamp("sg", [0, 2.8, 4.2], "#c0d0e0", 0.09, 6, true);
  b.lamp("sg", [0, 2.8, 9.799999999999999], "#c0d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 12.4], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
