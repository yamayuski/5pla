import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鉄塔下部の保守階段と踊り場（x=-1.5〜1.5, z=0〜12）。碍子点検盤 gaishi, 工具箱 kogu, 警告看板 keikoku, 昇降梯子 hashigo, 地上扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707880");
  const wall = b.mat("#808890");
  const ceil = b.mat("#303840");
  b.room("kt", [0, 0, 6.0], 3, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("gaishi", b.box("gaishi", [0.5, 1.0, 0.3], [-1.2, 0.5, 3], b.mat("#a0a8b0")));
  b.register("kogu", b.box("kogu", [0.6, 0.4, 0.4], [1.2, 0.2, 5], b.mat("#c04020")));
  b.register("keikoku", b.box("keikoku", [0.8, 0.6, 0.1], [-1.0, 1.6, 7], b.mat("#e0c020")));
  b.register("hashigo", b.box("hashigo", [0.4, 2.4, 0.1], [1.0, 1.2, 9], b.mat("#808080")));
  b.sign("kt-s", ["踊り場", "高圧　上部作業中　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#404830", fg: "#f8f0a0" });
  b.lamp("kt", [0, 2.5999999999999996, 3.5999999999999996], "#d8e8ff", 0.09, 6, true);
  b.lamp("kt", [0, 2.5999999999999996, 8.399999999999999], "#d8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 10.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
