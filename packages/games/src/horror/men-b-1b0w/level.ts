import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな製麺所の作業場と乾燥室（x=-2.5〜2.5, z=0〜11）。乾燥棚 kansou, 製麺機 seimen, 打ち台 uchidai, 秤 hakari, 勝手口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b898");
  const wall = b.mat("#a09878");
  const ceil = b.mat("#14100a");
  b.room("mn", [0, 0, 5.5], 5, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kansou", b.box("kansou", [0.4, 2.2, 3.0], [-2.2, 1.1, 3.2], b.mat("#d8c898")));
  b.register("seimen", b.box("seimen", [1.0, 1.2, 0.8], [1.6, 0.6, 4.8], b.mat("#808890")));
  b.register("uchidai", b.box("uchidai", [1.6, 0.8, 0.9], [-1.0, 0.4, 6.8], b.mat("#9a7a50")));
  b.register("hakari", b.box("hakari", [0.4, 0.4, 0.3], [2.0, 1.0, 8.8], b.mat("#b0b0b0")));
  b.sign("mn-s", ["作業場", "朝四時　仕込み　開始"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#14100a", fg: "#fff0c0" });
  b.lamp("mn", [0, 3.0, 3.3], "#fff0c0", 0.09, 6, true);
  b.lamp("mn", [0, 3.0, 7.699999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mn-hito", [0.0, 0, 9.6], { ...fig, cloth: "#030200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mn-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
