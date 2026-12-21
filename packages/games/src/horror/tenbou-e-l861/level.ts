import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 展望台の屋上デッキ（x=-3〜3, z=0〜11）。望遠鏡 boenkyo, ベンチ benchi, 柵 saku, 案内板 annai, 階段室 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707880");
  const wall = b.mat("#484e58");
  const ceil = b.mat("#06080e");
  b.room("tb", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#00020a"), { locked: true, interactive: false });
  b.register("boenkyo", b.box("boenkyo", [0.4, 1.4, 0.4], [-1.6, 0.7, 2.4], b.mat("#303a48")));
  b.register("benchi", b.box("benchi", [1.8, 0.5, 0.5], [1.8, 0.25, 4.4], b.mat("#5a4030")));
  b.register("saku", b.box("saku", [4.0, 1.0, 0.1], [0.0, 0.5, 6.4], b.mat("#404850")));
  b.register("annai", b.box("annai", [1.0, 0.6, 0.1], [-2.4, 1.5, 8.6], b.mat("#a0b0c0")));
  b.sign("tb-s", ["展望台", "閉園　立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#06080e", fg: "#a0c0ff" });
  b.lamp("tb", [0, 2.5999999999999996, 3.3], "#a0b8e0", 0.09, 6, true);
  b.lamp("tb", [0, 2.5999999999999996, 7.699999999999999], "#a0b8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tb-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020306", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tb-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
