import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 二十四時間ジム（x=-3.5〜3.5, z=0〜12）。ランニングマシン mashin, 鏡 kagami, ダンベルラック rakku, ロッカー rokka, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585860");
  const wall = b.mat("#686870");
  const ceil = b.mat("#303038");
  b.room("jm", [0, 0, 6.0], 7, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("mashin", b.box("mashin", [0.9, 1.2, 1.8], [-1.8, 0.6, 3], b.mat("#202428")));
  b.register("kagami", b.box("kagami", [3.0, 1.6, 0.05], [0, 1.4, 0.1], b.mat("#a8c0d0")));
  b.register("rakku", b.box("rakku", [1.8, 0.8, 0.5], [2.6, 0.4, 6], b.mat("#404048")));
  b.register("rokka", b.box("rokka", [1.6, 1.8, 0.4], [-2.6, 0.9, 9], b.mat("#708098")));
  b.sign("jm-s", ["ジム", "二十四時間営業　（無人時間帯　防犯カメラ作動中）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#383840", fg: "#e8f0ff" });
  b.lamp("jm", [0, 2.5999999999999996, 3.5999999999999996], "#d0e0ff", 0.09, 6, true);
  b.lamp("jm", [0, 2.5999999999999996, 8.399999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jm-hito", [0.0, 0, 10.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jm-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
