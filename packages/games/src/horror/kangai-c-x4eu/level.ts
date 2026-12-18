import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田んぼ脇の水門小屋（x=-3〜3, z=0〜12）。ハンドル handle, 水位標 hyo, 工具箱 kogu, 用水の覗き窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7060");
  const wall = b.mat("#58604a");
  const ceil = b.mat("#2c3024");
  b.room("kg", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("handle", b.box("handle", [0.8, 1.0, 0.3], [-2.2, 0.5, 3], b.mat("#704030")));
  b.register("hyo", b.box("hyo", [0.2, 1.8, 0.4], [2.7, 0.9, 5.5], b.mat("#c0c0a0")));
  b.register("kogu", b.box("kogu", [0.7, 0.4, 0.4], [-2.0, 0.2, 8], b.mat("#a05020")));
  b.register("mado", b.box("mado", [1.2, 0.8, 0.1], [1.5, 1.4, 9.8], b.mat("#101820")));
  b.sign("kg-s", ["水門", "夜間の　開閉禁止　水が　聞いている"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3024", fg: "#c8e0b0" });
  b.lamp("kg", [0, 2.8, 3.5999999999999996], "#c8e0b0", 0.09, 6, true);
  b.lamp("kg", [0, 2.8, 8.399999999999999], "#c8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg-hito", [0.0, 0, 10.6], { ...fig, cloth: "#040806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
