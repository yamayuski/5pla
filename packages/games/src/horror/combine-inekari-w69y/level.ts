import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 稲田に停めたコンバインの運転席（x=-3〜3, z=0〜12）。操作レバー lever2, 穂のタンク tank, ライト light, 作業日報 nippou2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6038");
  const wall = b.mat("#807648");
  const ceil = b.mat("#2c2810");
  b.room("cb", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("lever2", b.box("lever2", [0.2, 0.8, 0.2], [-1.6, 0.6, 3], b.mat("#c03030")));
  b.register("tank", b.box("tank", [1.2, 1.2, 1.0], [2.3, 0.6, 5], b.mat("#608030")));
  b.register("light", b.box("light", [0.5, 0.4, 0.3], [-2.4, 2.0, 7.5], b.mat("#fff0c0")));
  b.register("nippou2", b.box("nippou2", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("cb-s", ["運転席", "稲刈り　夜間　第三圃場"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#505020", fg: "#fffbd0" });
  b.lamp("cb", [0, 2.4, 3.5999999999999996], "#fff0a0", 0.09, 6, true);
  b.lamp("cb", [0, 2.4, 8.399999999999999], "#fff0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("combine-hito", [1.6, 0, 9.6], { ...fig, cloth: "#303018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("combine-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
