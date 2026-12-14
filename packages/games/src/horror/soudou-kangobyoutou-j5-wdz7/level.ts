import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病棟のナースステーション前の廊下（x=-2〜2, z=0〜15）。ナースコール盤 corepanel, 車椅子 kuruma, 点滴スタンド tenteki, 病室札 satsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0cc");
  const wall = b.mat("#d8e0dc");
  const ceil = b.mat("#8a9490");
  b.room("sk2", [0, 0, 7.5], 4, 15, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030505"), { locked: true, interactive: false });
  b.register("corepanel", b.box("corepanel", [0.8, 0.5, 0.1], [1.8, 1.3, 2.5], b.mat("#202830")));
  b.register("kuruma", b.box("kuruma", [0.6, 0.9, 0.8], [-1.4, 0.45, 6], b.mat("#404850")));
  b.register("tenteki", b.box("tenteki", [0.1, 1.8, 0.1], [1.6, 0.9, 9], b.mat("#c0c0c0")));
  b.register("satsu", b.box("satsu", [0.4, 0.15, 0.03], [1.95, 1.8, 12], b.mat("#e0e0d0")));
  b.sign("sk2-s", ["病棟廊下", "夜間　面会禁止　（ナースコールには　必ず　応答）"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#406058", fg: "#e0fff0" });
  b.lamp("sk2", [0, 2.5999999999999996, 4.5], "#e0fff0", 0.09, 6, true);
  b.lamp("sk2", [0, 2.5999999999999996, 10.5], "#e0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk2-hito", [0.0, 0, 13.6], { ...fig, cloth: "#0a0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk2-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
