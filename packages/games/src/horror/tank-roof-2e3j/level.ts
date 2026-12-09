import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * マンション屋上（x=-5〜5, z=0〜14）。貯水槽 tank（奥）、点検蓋 hatch、梯子の室外機 unit、
 * 出口の鉄扉 stair-door、人影 swimmer は水槽の縁。屋外のため暗い天井。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6c70");
  const wall = b.mat("#4a4c52");
  b.room("roof", [0, 0, 7], 10, 14, 3.0, { floor, wall, ceiling: b.mat("#0a0c18") }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("stair-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a7a6a"), { locked: true, interactive: false });
  b.register("tank", b.box("tank", [3, 2.2, 3], [0, 1.1, 11], b.mat("#8a9aa0")));
  b.register("hatch", b.box("hatch", [0.8, 0.1, 0.8], [0, 2.25, 11], b.mat("#aab4b8"), { collide: false }));
  b.register("unit", b.box("unit", [1.4, 1.0, 0.8], [-3.5, 0.5, 5], b.mat("#c8ccd0")));
  b.sign("rule", ["貯水槽　立入禁止", "点検は日中に限る"], [1.2, 0.5], [0, 1.6, 9.45], Math.PI, { bg: "#d03030", fg: "#fff" });
  b.sign("log", ["水質検査記録", "本日　異常なし（人数　一）"], [1.2, 0.5], [-4.95, 1.6, 7], Math.PI / 2, { bg: "#f0ecd8", fg: "#222" });
  b.lamp("roof", [0, 2.8, 4], "#e8f0ff", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("swimmer", [1.2, 0, 9.0], { ...fig, cloth: "#203848", longHair: true }, false).rotation.y = Math.PI;
  b.figure("rise", [0, 0, 8.0], { ...fig, cloth: "#183040", longHair: true, height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
