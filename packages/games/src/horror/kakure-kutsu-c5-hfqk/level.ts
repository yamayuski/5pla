import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 体育館の更衣室前の廊下（x=-2〜2, z=0〜12）。靴箱 getabako, ベンチ bench, ロッカー rokka, 掲示板 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a098");
  const wall = b.mat("#b0b0a8");
  const ceil = b.mat("#50504a");
  b.room("kt", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("getabako", b.box("getabako", [0.4, 1.6, 2.0], [-1.8, 0.8, 3.5], b.mat("#807860")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.4], [1.4, 0.25, 6], b.mat("#907850")));
  b.register("rokka", b.box("rokka", [0.5, 1.8, 1.2], [1.8, 0.9, 9], b.mat("#708090")));
  b.register("keiji", b.box("keiji", [0.8, 0.6, 0.05], [-1.9, 1.6, 10.5], b.mat("#e0e0c0")));
  b.sign("kt-s", ["更衣室前", "下足は　名前の札の　棚へ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#605030", fg: "#fff0d0" });
  b.lamp("kt", [0, 2.5999999999999996, 3.5999999999999996], "#f0f0d8", 0.09, 6, true);
  b.lamp("kt", [0, 2.5999999999999996, 8.399999999999999], "#f0f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 10.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
