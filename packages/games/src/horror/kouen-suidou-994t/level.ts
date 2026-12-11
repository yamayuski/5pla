import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の公園の東屋（x=-3〜3, z=0〜12）。水飲み場 mizunomi、ブランコ buranko、ベンチ bench7、公衆トイレの扉 toire、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3828");
  const wall = b.mat("#44563e");
  const ceil = b.mat("#1a2418");
  b.room("kp", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a06"), { locked: true, interactive: false });
  b.register("mizunomi", b.box("mizunomi", [0.4, 0.9, 0.4], [-2.4, 0.45, 3], b.mat("#808880")));
  b.register("buranko", b.box("buranko", [1.6, 2.0, 0.2], [2.0, 1.0, 5], b.mat("#505050")));
  b.register("bench7", b.box("bench7", [1.4, 0.4, 0.5], [-2.0, 0.2, 7.5], b.mat("#604830")));
  b.register("toire", b.box("toire", [1.0, 2.0, 0.1], [2.2, 1.0, 9.8], b.mat("#608060")));
  b.sign("kp-s", ["公園", "夜間　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#608048", fg: "#ffffff" });
  b.lamp("kp", [0, 2.8, 3.5999999999999996], "#a8c8a0", 0.09, 6, true);
  b.lamp("kp", [0, 2.8, 8.399999999999999], "#a8c8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onna5", [0.6, 0, 10.4], { ...fig, cloth: "#a0a0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onna6", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
