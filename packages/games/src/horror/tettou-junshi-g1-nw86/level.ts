import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の送電鉄塔の根元の点検小屋（x=-2.5〜2.5, z=0〜10）。点検簿 bo, 梯子 hashigo, 制御盤 seigyo, 工具箱 kogu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505858");
  const wall = b.mat("#606868");
  const ceil = b.mat("#2c3030");
  b.room("tj", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020303"), { locked: true, interactive: false });
  b.register("bo", b.box("bo", [0.6, 0.1, 0.4], [-1.6, 0.9, 3], b.mat("#c0b890")));
  b.register("hashigo", b.box("hashigo", [0.6, 2.2, 0.2], [2.2, 1.1, 4.5], b.mat("#808888")));
  b.register("seigyo", b.box("seigyo", [0.8, 1.4, 0.4], [-2.2, 0.7, 6.5], b.mat("#405058")));
  b.register("kogu", b.box("kogu", [0.8, 0.4, 0.5], [1.8, 0.2, 8.2], b.mat("#a03030")));
  b.sign("tj-s", ["点検小屋", "送電中　高電圧　危険　（単独作業　禁止）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#303838", fg: "#e8f8ff" });
  b.lamp("tj", [0, 2.4, 3.0], "#d8f0ff", 0.09, 6, true);
  b.lamp("tj", [0, 2.4, 7.0], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tj-hito", [0.0, 0, 8.6], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tj-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
