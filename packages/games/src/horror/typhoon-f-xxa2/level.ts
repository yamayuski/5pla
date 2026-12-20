import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校体育館の避難所（x=-3〜3, z=0〜12）。受付 uketsuke, 毛布の山 moufu, ラジオ radio, ステージ stage, 非常扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a78");
  const wall = b.mat("#5a5a4a");
  const ceil = b.mat("#0a0a0a");
  b.room("ty", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.6, 0.9, 0.6], [-2.0, 0.45, 2.2], b.mat("#8a7a5a")));
  b.register("moufu", b.box("moufu", [2.0, 0.5, 1.4], [1.6, 0.25, 4.6], b.mat("#7a5a5a")));
  b.register("radio", b.box("radio", [0.4, 0.3, 0.2], [-2.2, 0.9, 7.0], b.mat("#303030")));
  b.register("stage", b.box("stage", [5.0, 0.8, 1.6], [0.0, 0.4, 10.4], b.mat("#6a4a2a")));
  b.sign("ty-s", ["体育館", "避難所　収容人数　超過"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0a0a", fg: "#e8e0b0" });
  b.lamp("ty", [0, 3.8, 3.5999999999999996], "#e8e0b0", 0.09, 6, true);
  b.lamp("ty", [0, 3.8, 8.399999999999999], "#e8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ty-hito", [0.0, 0, 8.6], { ...fig, cloth: "#020202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ty-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
