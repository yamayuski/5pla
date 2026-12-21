import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町道場の稽古場（x=-3〜3, z=0〜12）。鏡餅 kagami, 木槌 kizuchi, 竹刀立て shinai, 神棚 kamidana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7048");
  const wall = b.mat("#9a8058");
  const ceil = b.mat("#3a2c18");
  b.room("kd", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0804"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [0.7, 0.5, 0.7], [-2.2, 0.9, 3.5], b.mat("#f4f0e4")));
  b.register("kizuchi", b.box("kizuchi", [0.2, 0.2, 0.5], [2.5, 0.9, 5], b.mat("#a08050")));
  b.register("shinai", b.box("shinai", [0.6, 1.2, 0.3], [-2.8, 0.6, 8], b.mat("#806040")));
  b.register("kamidana", b.box("kamidana", [0.8, 0.4, 0.3], [2.8, 2.0, 9.5], b.mat("#c0a070")));
  b.sign("kd-s", ["道場", "鏡開き　正月十一日"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#583c20", fg: "#fff0d0" });
  b.lamp("kd", [0, 3.0, 3.5999999999999996], "#ffe8b0", 0.09, 6, true);
  b.lamp("kd", [0, 3.0, 8.399999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kagami-monjin", [1.6, 0, 9.6], { ...fig, cloth: "#2c2418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kagami-monjin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
