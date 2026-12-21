import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の堤防の釣り座（x=-3〜3, z=0〜12）。クーラーボックス cooler、竿受け saoke、ランタン lantern、魚籠 biku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#203040");
  const wall = b.mat("#304860");
  const ceil = b.mat("#101c28");
  b.room("tb", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080c"), { locked: true, interactive: false });
  b.register("cooler", b.box("cooler", [1.0, 0.5, 0.6], [-2.2, 0.25, 3], b.mat("#2060a0")));
  b.register("saoke", b.box("saoke", [0.1, 1.2, 0.1], [2.3, 0.6, 5], b.mat("#404040")));
  b.register("lantern", b.box("lantern", [0.3, 0.4, 0.3], [-2.0, 0.2, 7], b.mat("#e0a040")));
  b.register("biku", b.box("biku", [0.5, 0.5, 0.5], [2.3, 0.25, 9], b.mat("#907040")));
  b.sign("tb-s", ["堤防", "夜釣り　自己責任"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("tb", [0, 2.8, 3.5999999999999996], "#80b0d0", 0.09, 6, true);
  b.lamp("tb", [0, 2.8, 8.399999999999999], "#80b0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuribito", [1.6, 0, 10.4], { ...fig, cloth: "#203040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuribito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
