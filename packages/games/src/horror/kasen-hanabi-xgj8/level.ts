import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川敷の運営テント（x=-3〜3, z=0〜12）。進行表 shinko、ラジカセ radio5、クーラーボックス cooler、打上げ筒 tsutsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585848");
  const wall = b.mat("#706e5c");
  const ceil = b.mat("#403e34");
  b.room("kh", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1a14"), { locked: true, interactive: false });
  b.register("shinko", b.box("shinko", [0.6, 0.05, 0.45], [0.5, 0.9, 3.5], b.mat("#e8e0c8")));
  b.register("radio5", b.box("radio5", [0.5, 0.3, 0.2], [-2.3, 1.0, 5], b.mat("#303030")));
  b.register("cooler", b.box("cooler", [0.8, 0.5, 0.5], [2.3, 0.25, 7], b.mat("#2050a0")));
  b.register("tsutsu", b.cylinder("tsutsu", 0.2, 1.4, [-2.4, 0.7, 10], b.mat("#383838")));
  b.sign("kh-s", ["花火大会　運営本部", "21:00　終了"], [0.9, 0.5], [0, 2.3, 11.9], Math.PI, { bg: "#102040", fg: "#ffe080" });
  b.lamp("kh", [0, 2.6, 4], "#e0d0a0", 0.1, 7, true);
  b.lamp("kh", [0, 2.6, 9], "#d8c898", 0.08, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yukata", [2.4, 0, 10.5], { ...fig, cloth: "#a03060", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yukata2", [0, 0, 11.0], { ...fig, cloth: "#101020", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
