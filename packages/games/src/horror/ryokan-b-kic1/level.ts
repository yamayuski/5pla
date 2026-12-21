import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の帳場裏の交換室（x=-2〜2, z=0〜9）。交換台 koukan, 内線表 naisen, 椅子 isu, 保管箱 hokan, 廊下の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a50");
  const wall = b.mat("#4a3c28");
  const ceil = b.mat("#0c0804");
  b.room("ry", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("koukan", b.box("koukan", [1.6, 1.0, 0.6], [0.0, 0.5, 2.2], b.mat("#3a2a1a")));
  b.register("naisen", b.box("naisen", [1.0, 0.7, 0.1], [-1.8, 1.4, 4.2], b.mat("#e0d8b8")));
  b.register("isu", b.box("isu", [0.5, 0.5, 0.5], [1.4, 0.25, 5.4], b.mat("#5a3a2a")));
  b.register("hokan", b.box("hokan", [1.0, 0.6, 0.6], [-1.5, 0.3, 7.2], b.mat("#6a4a2a")));
  b.sign("ry-s", ["交換室", "内線　全室　空室"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#0c0804", fg: "#f0c880" });
  b.lamp("ry", [0, 2.4, 2.6999999999999997], "#f0c880", 0.09, 6, true);
  b.lamp("ry", [0, 2.4, 6.3], "#f0c880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ry-hito", [0.0, 0, 7.4], { ...fig, cloth: "#030201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ry-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
