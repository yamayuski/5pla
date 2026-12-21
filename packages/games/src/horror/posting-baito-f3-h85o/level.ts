import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い団地の一階廊下（x=-1.5〜1.5, z=0〜14）。郵便受けの列 ukebako, チラシの束 chirashi, 管理人室 kanri, 掲示板 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#9a9a90");
  const ceil = b.mat("#4a4a40");
  b.room("po", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("ukebako", b.box("ukebako", [0.3, 1.0, 6.0], [-1.3, 1.2, 6], b.mat("#707078")));
  b.register("chirashi", b.box("chirashi", [0.5, 0.4, 0.3], [1.0, 0.2, 3], b.mat("#f0f0e0")));
  b.register("kanri", b.box("kanri", [0.8, 1.2, 0.3], [1.0, 1.2, 9], b.mat("#506050")));
  b.register("keiji", b.box("keiji", [1.0, 0.8, 0.05], [1.4, 1.6, 11.5], b.mat("#a08050")));
  b.sign("po-s", ["団地", "チラシ投函禁止　（違反者は　警察に通報します）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c02020", fg: "#f8f0e0" });
  b.lamp("po", [0, 2.4, 4.2], "#f0f0d0", 0.09, 6, true);
  b.lamp("po", [0, 2.4, 9.799999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("po-hito", [0.0, 0, 12.4], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("po-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
