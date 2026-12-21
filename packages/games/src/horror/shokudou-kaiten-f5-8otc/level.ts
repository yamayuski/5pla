import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 厨房（x=-3〜3, z=0〜11）。配膳車 haizen, 名札トレー tray, 冷蔵庫 reizou, 献立表 kondate, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d0");
  const wall = b.mat("#d8e0e0");
  const ceil = b.mat("#708080");
  b.room("sd", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020303"), { locked: true, interactive: false });
  b.register("haizen", b.box("haizen", [1.0, 1.6, 0.7], [-2.0, 0.8, 3.0], b.mat("#a0a8a8")));
  b.register("tray", b.box("tray", [1.0, 0.1, 0.7], [2.2, 0.9, 4.5], b.mat("#e0e0d0")));
  b.register("reizou", b.box("reizou", [1.2, 1.8, 0.7], [-2.2, 0.9, 7.0], b.mat("#d0d8e0")));
  b.register("kondate", b.box("kondate", [0.8, 0.6, 0.05], [2.9, 1.6, 8.5], b.mat("#f0f0e0")));
  b.sign("sd-s", ["厨房", "朝食　配膳準備　（全　三十二食）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#307070", fg: "#f0ffff" });
  b.lamp("sd", [0, 2.8, 3.3], "#e0ffff", 0.09, 6, true);
  b.lamp("sd", [0, 2.8, 7.699999999999999], "#e0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sd-hito", [0.0, 0, 9.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sd-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
