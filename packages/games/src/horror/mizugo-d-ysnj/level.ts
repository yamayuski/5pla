import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川べりの小道と地蔵の列（x=-3〜3, z=0〜12）。地蔵の列 jizo, 風車の供え物 kazaguruma, 小さな祠 hokora, 土手の階段 dote, 帰り道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6050");
  const wall = b.mat("#3a4030");
  const ceil = b.mat("#0a0e0a");
  b.room("mz", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("jizo", b.box("jizo", [2.4, 0.6, 0.4], [-1.2, 0.3, 3.0], b.mat("#8a8a80")));
  b.register("kazaguruma", b.box("kazaguruma", [0.3, 0.5, 0.1], [2.0, 0.6, 4.8], b.mat("#e04070")));
  b.register("hokora", b.box("hokora", [0.8, 0.8, 0.6], [-2.2, 0.4, 7.2], b.mat("#6a5a40")));
  b.register("dote", b.box("dote", [1.4, 0.6, 1.4], [2.0, 0.3, 9.0], b.mat("#4a5a3a")));
  b.sign("mz-s", ["川べり", "地蔵尊　お参りの方は　日没までに　お帰りください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0e0a", fg: "#d0e0c0" });
  b.lamp("mz", [0, 3.1999999999999997, 3.5999999999999996], "#d0e0c0", 0.09, 6, true);
  b.lamp("mz", [0, 3.1999999999999997, 8.399999999999999], "#d0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mz-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mz-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
