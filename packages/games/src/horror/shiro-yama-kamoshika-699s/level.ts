import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 猟師小屋（x=-2.5〜2.5, z=0〜10）。見回り帳 mimawari、罠の道具 wana、吊るされた毛皮 kegawa、囲炉裏 irori3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#503c28");
  const wall = b.mat("#705a40");
  const ceil = b.mat("#3c2c1c");
  b.room("sy4", [0, 0, 5.0], 5, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#180e06"), { locked: true, interactive: false });
  b.register("mimawari", b.box("mimawari", [0.5, 0.04, 0.4], [0.8, 0.9, 3.5], b.mat("#d8c898")));
  b.register("wana", b.box("wana", [0.6, 0.2, 0.6], [-2.0, 0.1, 5], b.mat("#484848")));
  b.register("kegawa", b.box("kegawa", [0.8, 1.4, 0.1], [2.4, 1.3, 6], b.mat("#785830")));
  b.register("irori3", b.box("irori3", [1.0, 0.2, 1.0], [0, 0.1, 7.5], b.mat("#383028")));
  b.sign("sy3-s", ["猟師小屋", "熊注意"], [0.8, 0.4], [0, 2.0, 9.9], Math.PI, { bg: "#a02020", fg: "#fff0d0" });
  b.lamp("sy4", [0, 2.2, 3], "#e0a860", 0.1, 5, true);
  b.lamp("sy4", [0, 2.2, 7], "#d89c58", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryoushi", [1.8, 0, 8.6], { ...fig, cloth: "#383020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryoushi2", [0, 0, 9.2], { ...fig, cloth: "#0c0804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
