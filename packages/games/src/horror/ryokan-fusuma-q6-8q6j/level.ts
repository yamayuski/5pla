import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い旅館の二階廊下（x=-2〜2, z=0〜18）。襖 fusuma, 行灯 andon, 掛け軸 kakejiku, 布団 futon, 階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7050");
  const wall = b.mat("#9a8060");
  const ceil = b.mat("#3a2810");
  b.room("rf", [0, 0, 9.0], 4, 18, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("fusuma", b.box("fusuma", [0.1, 2.0, 1.4], [1.9, 1.0, 5], b.mat("#d8d0b0")));
  b.register("andon", b.box("andon", [0.4, 0.8, 0.4], [-1.5, 0.4, 8], b.mat("#c09040")));
  b.register("kakejiku", b.box("kakejiku", [0.8, 1.4, 0.05], [-1.95, 1.6, 11], b.mat("#a09070")));
  b.register("futon", b.box("futon", [1.0, 0.2, 2.0], [0.5, 0.1, 14], b.mat("#c0c0d0")));
  b.sign("rf-s", ["旅館", "お客様へ　夜間は　襖を　開けないでください"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#603020", fg: "#fff0d8" });
  b.lamp("rf", [0, 2.5999999999999996, 5.3999999999999995], "#ffd090", 0.09, 6, true);
  b.lamp("rf", [0, 2.5999999999999996, 12.6], "#ffd090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rf-hito", [0.0, 0, 16.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rf-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
