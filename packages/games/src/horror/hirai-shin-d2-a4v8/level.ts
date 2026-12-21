import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鉄塔の足場（x=-1.2〜1.2, z=0〜14）。作業灯 touu, 工具袋 kougu, 計器箱 keiki, 避雷針の根元 hirai, 降り口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707880");
  const wall = b.mat("#808890");
  const ceil = b.mat("#303840");
  b.room("hi", [0, 0, 7.0], 2.4, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.4, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020306"), { locked: true, interactive: false });
  b.register("touu", b.box("touu", [0.3, 0.5, 0.3], [-1.0, 0.9, 3], b.mat("#e0e040")));
  b.register("kougu", b.box("kougu", [0.5, 0.4, 0.4], [0.9, 0.2, 5.5], b.mat("#506030")));
  b.register("keiki", b.box("keiki", [0.5, 0.7, 0.3], [-1.0, 0.9, 8.5], b.mat("#c0c0c0")));
  b.register("hirai", b.box("hirai", [0.2, 2.4, 0.2], [0.8, 1.2, 12], b.mat("#a0a0a0")));
  b.sign("hi-s", ["足場", "雷雨注意　登頂中　単独禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e0c020", fg: "#101010" });
  b.lamp("hi", [0, 3.4, 4.2], "#d0e0ff", 0.09, 6, true);
  b.lamp("hi", [0, 3.4, 9.799999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hi-hito", [0.0, 0, 12.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hi-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
