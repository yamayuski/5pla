import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 時計塔の機械室（x=-2〜2, z=0〜9）。大歯車 haguruma, 振り子 furiko, 点検表 tenken, 配電盤 haiden, 階段の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a625a");
  const wall = b.mat("#5a524a");
  const ceil = b.mat("#2a2620");
  b.room("tk", [0, 0, 4.5], 4, 9, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("haguruma", b.box("haguruma", [1.2, 1.4, 0.3], [-1.5, 1.2, 2.5], b.mat("#8a7040")));
  b.register("furiko", b.box("furiko", [0.2, 2.0, 0.2], [1.2, 1.2, 4.0], b.mat("#a08040")));
  b.register("tenken", b.box("tenken", [0.6, 0.5, 0.05], [-1.9, 1.4, 6], b.mat("#e0d8b0")));
  b.register("haiden", b.box("haiden", [0.6, 1.4, 0.3], [1.7, 0.7, 8.0], b.mat("#506050")));
  b.sign("tk-s", ["時計塔", "時刻　厳守　（針を止めないこと）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#403020", fg: "#f0e0b0" });
  b.lamp("tk", [0, 3.1999999999999997, 2.6999999999999997], "#ffd8a0", 0.09, 6, true);
  b.lamp("tk", [0, 3.1999999999999997, 6.3], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 7.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
