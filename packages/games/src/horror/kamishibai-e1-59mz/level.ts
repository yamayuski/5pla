import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の和室と舞台（x=-3〜3, z=0〜12）。紙芝居の舞台 butai, 拍子木 hyoshigi, 座布団の列 zabuton, 掲示板 keiji, 公民館の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#907858");
  const wall = b.mat("#a08868");
  const ceil = b.mat("#403020");
  b.room("kme", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("butai", b.box("butai", [1.0, 0.8, 0.5], [0.0, 0.9, 10.5], b.mat("#a06030")));
  b.register("hyoshigi", b.box("hyoshigi", [0.3, 0.1, 0.1], [-2.0, 0.7, 3], b.mat("#c0a060")));
  b.register("zabuton", b.box("zabuton", [2.4, 0.1, 1.4], [1.4, 0.05, 6], b.mat("#a03030")));
  b.register("keiji", b.box("keiji", [1.2, 0.8, 0.1], [-2.9, 1.6, 8], b.mat("#907050")));
  b.sign("kme-s", ["公民館", "紙芝居は　最後まで　見ること"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403020", fg: "#f8e8b8" });
  b.lamp("kme", [0, 2.5999999999999996, 3.5999999999999996], "#f8e0a8", 0.09, 6, true);
  b.lamp("kme", [0, 2.5999999999999996, 8.399999999999999], "#f8e0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kme-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kme-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
