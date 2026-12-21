import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の防波堤（x=-2〜2, z=0〜12）。バケツ bake, 竿 sao, ランタン lantern, 消波ブロック block, 堤防の階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404850");
  const wall = b.mat("#2c343c");
  const ceil = b.mat("#0c1014");
  b.room("ts", [0, 0, 6.0], 4, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("bake", b.box("bake", [0.5, 0.5, 0.5], [-1.0, 0.25, 3.0], b.mat("#2060a0")));
  b.register("sao", b.box("sao", [0.1, 0.1, 2.0], [1.4, 1.0, 5.0], b.mat("#202020")));
  b.register("lantern", b.box("lantern", [0.3, 0.4, 0.3], [-1.5, 0.2, 7.0], b.mat("#e0a030")));
  b.register("block", b.box("block", [1.2, 0.8, 1.0], [1.4, 0.4, 9.0], b.mat("#505050")));
  b.sign("ts-s", ["防波堤", "立入禁止　夜間の釣りは　ご遠慮ください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0c1014", fg: "#a0d0ff" });
  b.lamp("ts", [0, 2.8, 3.5999999999999996], "#a0d0ff", 0.09, 6, true);
  b.lamp("ts", [0, 2.8, 8.399999999999999], "#a0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ts-hito", [0.0, 0, 10.4], { ...fig, cloth: "#030406", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ts-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
