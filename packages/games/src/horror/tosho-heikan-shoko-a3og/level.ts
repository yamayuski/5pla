import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市立図書館の地下閉架書庫（x=-3〜3, z=0〜14）。書架 shoka, 検索端末 tanmatsu, 返却ボックス henkyaku, 貸出カード card, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4640");
  const wall = b.mat("#5a564c");
  const ceil = b.mat("#1c1810");
  b.room("th", [0, 0, 7.0], 6, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("shoka", b.box("shoka", [2.0, 2.0, 0.5], [-1.6, 1.0, 3.5], b.mat("#604830")));
  b.register("tanmatsu", b.box("tanmatsu", [0.5, 0.6, 0.4], [2.5, 0.9, 5.5], b.mat("#808888")));
  b.register("henkyaku", b.box("henkyaku", [0.8, 0.8, 0.5], [-2.2, 0.4, 9.5], b.mat("#a0a090")));
  b.register("card", b.box("card", [0.4, 0.04, 0.3], [2.5, 0.9, 11], b.mat("#e8e0c8")));
  b.sign("th-s", ["閉架書庫", "蔵書　十二万冊"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2c2820", fg: "#f0e8c8" });
  b.lamp("th", [0, 2.4, 4.2], "#e0d0a0", 0.09, 6, true);
  b.lamp("th", [0, 2.4, 9.799999999999999], "#e0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tosho-hito", [-1.7, 0, 11.6], { ...fig, cloth: "#100c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tosho-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
