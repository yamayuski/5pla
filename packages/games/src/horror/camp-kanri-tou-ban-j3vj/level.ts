import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高原キャンプ場の管理棟（x=-3〜3, z=0〜11）。名簿 meibo, 鍵箱 kagibako, ランタン lantern, サイト図 site, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a44");
  const wall = b.mat("#5a6a54");
  const ceil = b.mat("#1e261c");
  b.room("ck", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040806"), { locked: true, interactive: false });
  b.register("meibo", b.box("meibo", [0.5, 0.05, 0.35], [-1.8, 0.9, 3], b.mat("#e0dcc8")));
  b.register("kagibako", b.box("kagibako", [0.5, 0.6, 0.15], [2.9, 1.5, 4.8], b.mat("#404840")));
  b.register("lantern", b.box("lantern", [0.2, 0.3, 0.2], [-2.4, 0.9, 7], b.mat("#c8a050")));
  b.register("site", b.box("site", [0.9, 0.6, 0.05], [2.9, 1.5, 8.8], b.mat("#d8d4b8")));
  b.sign("ck-s", ["管理棟", "本日の宿泊　六組"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3a28", fg: "#f0f8e0" });
  b.lamp("ck", [0, 2.4, 3.3], "#d8e8c0", 0.09, 6, true);
  b.lamp("ck", [0, 2.4, 7.699999999999999], "#d8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("camp-hito", [-1.6, 0, 8.6], { ...fig, cloth: "#101810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("camp-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
