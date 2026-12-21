import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 渡し場の船着き小屋（x=-3〜3, z=0〜12）。舟 fune, 櫂 kai, 切符 kippu, 舫い綱 moyai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5660");
  const wall = b.mat("#5a6670");
  const ceil = b.mat("#1c2228");
  b.room("ws", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080a"), { locked: true, interactive: false });
  b.register("fune", b.box("fune", [1.2, 0.5, 2.6], [-1.8, 0.25, 4], b.mat("#504030")));
  b.register("kai", b.box("kai", [0.1, 0.1, 2.0], [2.6, 0.9, 5], b.mat("#907048")));
  b.register("kippu", b.box("kippu", [0.4, 0.3, 0.3], [-2.5, 0.9, 8], b.mat("#a08868")));
  b.register("moyai", b.box("moyai", [0.3, 0.3, 0.3], [2.5, 0.15, 9.5], b.mat("#706050")));
  b.sign("ws-s", ["船着き小屋", "最終便　十九時　対岸行"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3840", fg: "#d8f0ff" });
  b.lamp("ws", [0, 2.4, 3.5999999999999996], "#a0c8d8", 0.09, 6, true);
  b.lamp("ws", [0, 2.4, 8.399999999999999], "#a0c8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("watashi-hito", [1.6, 0, 9.2], { ...fig, cloth: "#0c1418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("watashi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
