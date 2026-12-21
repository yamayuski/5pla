import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海水浴場の監視塔の中（x=-2〜2, z=0〜10）。双眼鏡 soganko、ブイの図 buoy、無線 musen3、救命浮輪 ukiwa、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4448");
  const wall = b.mat("#78888c");
  const ceil = b.mat("#586468");
  b.room("ks2", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242c30"), { locked: true, interactive: false });
  b.register("soganko", b.box("soganko", [0.4, 0.2, 0.3], [-1.6, 1.1, 4], b.mat("#202428")));
  b.register("buoy", b.box("buoy", [0.8, 0.6, 0.05], [1.95, 1.5, 5], b.mat("#e8e8e0")));
  b.register("musen3", b.box("musen3", [0.4, 0.3, 0.2], [-1.6, 1.0, 7], b.mat("#304038")));
  b.register("ukiwa", b.cylinder("ukiwa", 0.4, 0.15, [1.4, 0.2, 8.5], b.mat("#d83020")));
  b.sign("ks2-s", ["遊泳区域", "営業時間外　遊泳禁止"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#0a2030", fg: "#ffffff" });
  b.lamp("ks2", [0, 2.4, 4], "#d8e8f0", 0.12, 6, true);
  b.lamp("ks2", [0, 2.4, 8], "#d0e0e8", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oyogi", [1.4, 0, 6.5], { ...fig, cloth: "#203038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaii2", [0, 0, 9.2], { ...fig, cloth: "#304850", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
