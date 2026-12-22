import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の旅館の帳場と廊下（x=-2〜2, z=0〜13）。内線電話 denwa, 鍵棚 kagidana, 衝立 tsuitate, 掛け軸 kakejiku, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a4a");
  const wall = b.mat("#5a4028");
  const ceil = b.mat("#100a06");
  b.room("nk", [0, 0, 6.5], 4, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.5, 0.3, 0.4], [-1.4, 1.0, 2.4], b.mat("#101010")));
  b.register("kagidana", b.box("kagidana", [1.2, 1.4, 0.3], [1.7, 1.2, 4.8], b.mat("#4a2a14")));
  b.register("tsuitate", b.box("tsuitate", [1.6, 1.6, 0.1], [-1.0, 0.8, 7.6], b.mat("#a08050")));
  b.register("kakejiku", b.box("kakejiku", [0.6, 1.4, 0.05], [1.9, 1.8, 10.0], b.mat("#d8c8a0")));
  b.sign("nk-s", ["帳場", "従業員以外　立入禁止　客室三番　使用中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#100a06", fg: "#ffd8a0" });
  b.lamp("nk", [0, 2.8, 3.9], "#ffd8a0", 0.09, 6, true);
  b.lamp("nk", [0, 2.8, 9.1], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 11.2], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
