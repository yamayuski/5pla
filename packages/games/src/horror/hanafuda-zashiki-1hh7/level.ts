import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い離れの座敷（x=-3〜3, z=0〜11）。花札の山 hanafuda, 座布団 zabuton, 行灯 andon2, 掛け軸 kakejiku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4838");
  const wall = b.mat("#805a48");
  const ceil = b.mat("#2c1a14");
  b.room("hf", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080402"), { locked: true, interactive: false });
  b.register("hanafuda", b.box("hanafuda", [0.8, 0.05, 0.6], [-1.2, 0.4, 3.5], b.mat("#206030")));
  b.register("zabuton", b.box("zabuton", [0.6, 0.1, 0.6], [2.4, 0.05, 5], b.mat("#a03030")));
  b.register("andon2", b.box("andon2", [0.4, 0.8, 0.4], [-2.5, 0.4, 7.5], b.mat("#f0d090")));
  b.register("kakejiku", b.box("kakejiku", [0.6, 1.2, 0.05], [2.8, 1.6, 9.5], b.mat("#d0c090")));
  b.sign("hf-s", ["離れ", "花札　一人　こいこい"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#502820", fg: "#ffe0d0" });
  b.lamp("hf", [0, 2.4, 3.3], "#ff9068", 0.09, 6, true);
  b.lamp("hf", [0, 2.4, 7.699999999999999], "#ff9068", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hana-onna", [1.6, 0, 8.8], { ...fig, cloth: "#a02030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hana-onna2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
