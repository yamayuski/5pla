import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** サイロの内部と底の作業室（x=-3〜3, z=0〜12）。梯子 hashigo, 温度棒 ondobou, 牧草の山 bokusou, 点検札 fuda, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a48");
  const wall = b.mat("#7a7a58");
  const ceil = b.mat("#26261a");
  b.room("sl", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080804"), { locked: true, interactive: false });
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [-2.6, 1.2, 3], b.mat("#808078")));
  b.register("ondobou", b.box("ondobou", [0.1, 1.2, 0.1], [2.6, 0.6, 5], b.mat("#c8c0a0")));
  b.register("bokusou", b.box("bokusou", [1.6, 0.9, 1.2], [-1.6, 0.45, 7.5], b.mat("#a09848")));
  b.register("fuda", b.box("fuda", [0.4, 0.3, 0.04], [2.9, 1.5, 9.5], b.mat("#e0d8b8")));
  b.sign("sl-s", ["作業室", "サイロ　底部　発酵確認"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#404028", fg: "#fcfcc8" });
  b.lamp("sl", [0, 3.4, 3.5999999999999996], "#f0f0a0", 0.09, 6, true);
  b.lamp("sl", [0, 3.4, 8.399999999999999], "#f0f0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("silo-kage", [1.6, 0, 9.4], { ...fig, cloth: "#101008", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("silo-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
