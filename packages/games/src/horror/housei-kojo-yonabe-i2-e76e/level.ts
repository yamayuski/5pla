import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな縫製工場（x=-3.5〜3.5, z=0〜12）。ミシン mishin, 裁断台 saidan, アイロン台 airon, 布の山 nuno, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a898");
  const wall = b.mat("#c0b8a8");
  const ceil = b.mat("#706858");
  b.room("hs", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("mishin", b.box("mishin", [0.8, 0.9, 0.6], [-2.2, 0.45, 3], b.mat("#505858")));
  b.register("saidan", b.box("saidan", [2.0, 0.9, 1.0], [1.5, 0.45, 5.5], b.mat("#c8b898")));
  b.register("airon", b.box("airon", [0.9, 0.9, 0.4], [-2.5, 0.45, 8], b.mat("#707068")));
  b.register("nuno", b.box("nuno", [1.0, 0.8, 1.0], [2.5, 0.4, 9.5], b.mat("#202020")));
  b.sign("hs-s", ["縫製工場", "納期　明日朝　（残り　二百着）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#706858", fg: "#f8f0d8" });
  b.lamp("hs", [0, 2.8, 3.5999999999999996], "#f0f0d8", 0.09, 6, true);
  b.lamp("hs", [0, 2.8, 8.399999999999999], "#f0f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hs-hito", [0.0, 0, 10.5], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
