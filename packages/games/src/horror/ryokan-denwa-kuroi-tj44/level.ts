import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い民宿の帳場（x=-3〜3, z=0〜10）。黒電話 denwaK、宿帳 yadochou、鍵棚 kagitana、柱時計 tokeiK、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a3c");
  const wall = b.mat("#8a7a58");
  const ceil = b.mat("#3c3020");
  b.room("mn", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#120c06"), { locked: true, interactive: false });
  b.register("denwaK", b.box("denwaK", [0.4, 0.3, 0.3], [-2.4, 0.95, 3], b.mat("#101010")));
  b.register("yadochou", b.box("yadochou", [0.4, 0.05, 0.3], [-2.2, 0.95, 4.5], b.mat("#e0d0a8")));
  b.register("kagitana", b.box("kagitana", [1.2, 0.8, 0.1], [2.9, 1.5, 5], b.mat("#503418")));
  b.register("tokeiK", b.box("tokeiK", [0.4, 1.0, 0.2], [2.6, 0.5, 8], b.mat("#604020")));
  b.sign("mn-s", ["民宿", "本日　満室"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#703018", fg: "#f0e0a0" });
  b.lamp("mn", [0, 2.4, 3.0], "#ffd890", 0.09, 6, true);
  b.lamp("mn", [0, 2.4, 7.0], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku5", [1.0, 0, 7.8], { ...fig, cloth: "#403830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku6", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
