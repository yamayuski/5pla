import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保育園の保育室と廊下（x=-3〜3, z=0〜12）。ままごとセット mama, お道具箱 odogu, 連絡帳 renraku, 絵本棚 ehon, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8a0");
  const wall = b.mat("#e8d8b0");
  const ceil = b.mat("#8a7a58");
  b.room("hy", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("mama", b.box("mama", [0.8, 0.5, 0.6], [-2.0, 0.25, 3], b.mat("#e08060")));
  b.register("odogu", b.box("odogu", [0.6, 0.8, 0.4], [2.2, 0.4, 5], b.mat("#80a0c0")));
  b.register("renraku", b.box("renraku", [0.3, 0.03, 0.22], [0.0, 0.7, 2], b.mat("#f0e0c0")));
  b.register("ehon", b.box("ehon", [1.0, 1.2, 0.3], [-2.5, 0.6, 8], b.mat("#b08850")));
  b.sign("hy-s", ["保育室", "延長保育　（お迎え　待ち）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a88858", fg: "#fff4d0" });
  b.lamp("hy", [0, 2.5999999999999996, 3.5999999999999996], "#fff4d0", 0.09, 6, true);
  b.lamp("hy", [0, 2.5999999999999996, 8.399999999999999], "#fff4d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hy-hito", [0.0, 0, 10.5], { ...fig, cloth: "#0c0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hy-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
