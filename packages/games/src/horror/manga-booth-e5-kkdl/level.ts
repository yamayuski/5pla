import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ネットカフェの通路と個室ブース（x=-2.5〜2.5, z=0〜14）。ドリンクバー dorinku, 受付 uketsuke, ブース扉 buusu, 本棚 hondana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a50");
  const wall = b.mat("#4a4a60");
  const ceil = b.mat("#202030");
  b.room("mb", [0, 0, 7.0], 5, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("dorinku", b.box("dorinku", [1.0, 1.6, 0.6], [-2.0, 0.8, 3], b.mat("#506080")));
  b.register("uketsuke", b.box("uketsuke", [1.2, 1.0, 0.5], [2.0, 0.5, 4.5], b.mat("#706050")));
  b.register("buusu", b.box("buusu", [0.1, 1.8, 1.2], [-2.4, 0.9, 8], b.mat("#383848")));
  b.register("hondana", b.box("hondana", [0.4, 2.0, 2.0], [2.3, 1.0, 10], b.mat("#504838")));
  b.sign("mb-s", ["ブース通路", "ご利用は　十二時間まで　（延長不可）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#303060", fg: "#c0d0ff" });
  b.lamp("mb", [0, 2.1999999999999997, 4.2], "#a0b0ff", 0.09, 6, true);
  b.lamp("mb", [0, 2.1999999999999997, 9.799999999999999], "#a0b0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mb-hito", [0.0, 0, 12.6], { ...fig, cloth: "#06060c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mb-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
