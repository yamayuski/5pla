import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 控室（x=-3〜3, z=0〜9）。ドレス dress, 鏡台 kyoudai, 席次表 sekiji, ブーケ bouquet, 廊下の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b8b8");
  const wall = b.mat("#d8c8c8");
  const ceil = b.mat("#806868");
  b.room("hn", [0, 0, 4.5], 6, 9, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040304"), { locked: true, interactive: false });
  b.register("dress", b.box("dress", [0.8, 1.8, 0.6], [-2.0, 0.9, 3.0], b.mat("#f0f0f0")));
  b.register("kyoudai", b.box("kyoudai", [1.2, 1.4, 0.4], [2.3, 0.7, 4.5], b.mat("#a08070")));
  b.register("sekiji", b.box("sekiji", [0.7, 0.9, 0.05], [-2.9, 1.6, 6.5], b.mat("#e8e0d0")));
  b.register("bouquet", b.box("bouquet", [0.4, 0.4, 0.4], [1.5, 0.8, 7.5], b.mat("#e0a0b0")));
  b.sign("hn-s", ["控室", "新婦様　控室　（ご準備中）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#a06070", fg: "#fff8f8" });
  b.lamp("hn", [0, 2.8, 2.6999999999999997], "#fff0f0", 0.09, 6, true);
  b.lamp("hn", [0, 2.8, 6.3], "#fff0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hn-hito", [0.0, 0, 7.4], { ...fig, cloth: "#0a0a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hn-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
