import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜明け前の干潟の桟橋近く（x=-4〜4, z=0〜14）。熊手 kumade, 貝のバケツ bucket, 潮位標 chii, 小屋 goya, 浜の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#586068");
  const ceil = b.mat("#2a3038");
  b.room("hk", [0, 0, 7.0], 8, 14, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("kumade", b.box("kumade", [0.2, 1.2, 0.2], [-3.0, 0.6, 3], b.mat("#705030")));
  b.register("bucket", b.box("bucket", [0.5, 0.4, 0.5], [2.6, 0.2, 5], b.mat("#3060a0")));
  b.register("chii", b.box("chii", [0.2, 2.4, 0.2], [-3.2, 1.2, 8], b.mat("#c0c0b0")));
  b.register("goya", b.box("goya", [1.4, 1.8, 1.4], [3.0, 0.9, 10.5], b.mat("#504838")));
  b.sign("hk-s", ["干潟", "満ち潮の　三十分前には　戻ること"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#203040", fg: "#c8e0ff" });
  b.lamp("hk", [0, 5.8, 4.2], "#c0d8f0", 0.09, 6, true);
  b.lamp("hk", [0, 5.8, 9.799999999999999], "#c0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 12.6], { ...fig, cloth: "#080a0e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
