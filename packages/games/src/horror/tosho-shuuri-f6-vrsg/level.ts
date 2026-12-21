import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鏡台の仕上げ部屋（x=-2.5〜2.5, z=0〜11）。大鏡 ookagami, 鏡台 kyoudai, 研磨台 kenma, 作業灯 sagyou, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a60");
  const wall = b.mat("#8a7a70");
  const ceil = b.mat("#3a2a28");
  b.room("ts", [0, 0, 5.5], 5, 11, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("ookagami", b.box("ookagami", [1.6, 1.8, 0.1], [-2.4, 1.0, 3.5], b.mat("#c0d0d8")));
  b.register("kyoudai", b.box("kyoudai", [1.0, 0.8, 0.6], [2.0, 0.4, 5.5], b.mat("#805030")));
  b.register("kenma", b.box("kenma", [1.2, 0.9, 0.7], [-2.0, 0.45, 8], b.mat("#706050")));
  b.register("sagyou", b.box("sagyou", [0.3, 1.2, 0.3], [2.2, 0.6, 9.5], b.mat("#c0a040")));
  b.sign("ts-s", ["仕上げ部屋", "鏡は　布を　かけて　保管"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503828", fg: "#fff0e0" });
  b.lamp("ts", [0, 2.6999999999999997, 3.3], "#f0e0d0", 0.09, 6, true);
  b.lamp("ts", [0, 2.6999999999999997, 7.699999999999999], "#f0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ts-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ts-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
