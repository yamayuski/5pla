import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 美容室のシャンプーコーナー（x=-2.5〜2.5, z=0〜9）。シャンプー台 dai, シャワー shower, タオル棚 tana, 鏡 kagami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8d0");
  const wall = b.mat("#e8dce0");
  const ceil = b.mat("#9a8a92");
  b.room("bs", [0, 0, 4.5], 5, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060506"), { locked: true, interactive: false });
  b.register("dai", b.box("dai", [0.8, 0.9, 1.4], [0, 0.45, 4], b.mat("#404040")));
  b.register("shower", b.box("shower", [0.2, 0.8, 0.2], [0.6, 1.2, 4], b.mat("#a0a0a0")));
  b.register("tana", b.box("tana", [1.0, 1.2, 0.4], [-2.1, 0.6, 6], b.mat("#e0d8d8")));
  b.register("kagami", b.box("kagami", [1.4, 1.0, 0.05], [0, 1.6, 0.3], b.mat("#2a3038")));
  b.sign("bs-s", ["シャンプー室", "お客様のお名前は　お聞きしません"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#705868", fg: "#ffe0f0" });
  b.lamp("bs", [0, 2.4, 2.6999999999999997], "#ffe8f0", 0.09, 6, true);
  b.lamp("bs", [0, 2.4, 6.3], "#ffe8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bs-hito", [0.0, 0, 7.8], { ...fig, cloth: "#0c080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bs-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
