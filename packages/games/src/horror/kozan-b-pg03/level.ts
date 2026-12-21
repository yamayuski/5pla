import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山中の送電鉄塔の足元と作業小屋（x=-3〜3, z=0〜12）。ヘルメット herume, 安全帯 anzen, 無線機 musen, 点検簿 tenken, 林道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6058");
  const wall = b.mat("#3e443c");
  const ceil = b.mat("#10141a");
  b.room("kz", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000104"), { locked: true, interactive: false });
  b.register("herume", b.box("herume", [0.4, 0.3, 0.4], [-2.0, 0.15, 3.0], b.mat("#e0c020")));
  b.register("anzen", b.box("anzen", [0.5, 0.1, 0.5], [1.8, 0.05, 5.0], b.mat("#c06020")));
  b.register("musen", b.box("musen", [0.4, 0.3, 0.2], [-1.6, 0.9, 7.5], b.mat("#303030")));
  b.register("tenken", b.box("tenken", [0.5, 0.7, 0.1], [2.2, 1.2, 9.5], b.mat("#d0d0c0")));
  b.sign("kz-s", ["鉄塔", "高所作業中　下を　見上げるな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#10141a", fg: "#b0c8e8" });
  b.lamp("kz", [0, 4.8, 3.5999999999999996], "#b0c8e8", 0.09, 6, true);
  b.lamp("kz", [0, 4.8, 8.399999999999999], "#b0c8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kz-hito", [0.0, 0, 10.4], { ...fig, cloth: "#02030a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kz-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
