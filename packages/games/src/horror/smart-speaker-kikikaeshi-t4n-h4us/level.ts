import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 一人暮らしのワンルーム（x=-3〜3, z=0〜9）。スマートスピーカー speaker, ベッド bed, 冷蔵庫 reizouko, クローゼット closet, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706860");
  const wall = b.mat("#8a8278");
  const ceil = b.mat("#383230");
  b.room("ss", [0, 0, 4.5], 6, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0808"), { locked: true, interactive: false });
  b.register("speaker", b.box("speaker", [0.15, 0.2, 0.15], [2.4, 1.0, 2], b.mat("#202428")));
  b.register("bed", b.box("bed", [1.2, 0.4, 2.0], [-2.2, 0.2, 6], b.mat("#b0a090")));
  b.register("reizouko", b.box("reizouko", [0.7, 1.6, 0.6], [2.5, 0.8, 7.5], b.mat("#d8d8d8")));
  b.register("closet", b.box("closet", [1.0, 2.0, 0.1], [-2.9, 1.0, 3], b.mat("#8a7050")));
  b.sign("ss-s", ["ワンルーム", "ひとり暮らし　301"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#585048", fg: "#fff4e0" });
  b.lamp("ss", [0, 2.3, 2.6999999999999997], "#ffe8d0", 0.09, 6, true);
  b.lamp("ss", [0, 2.3, 6.3], "#ffe8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ss-hito", [-2.2, 0, 3.4], { ...fig, cloth: "#12100e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ss-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
