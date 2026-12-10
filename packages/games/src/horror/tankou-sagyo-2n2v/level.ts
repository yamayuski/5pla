import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧炭鉱の巻上げ小屋（x=-3〜3, z=0〜12）。坑内電話 denwa、巻上げ機 maki、ランプ札掛け fudakake、坑口の扉 koukou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2a28");
  const wall = b.mat("#484844");
  const ceil = b.mat("#383834");
  b.room("tk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c18"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.3, 0.4, 0.2], [-2.8, 1.4, 3.5], b.mat("#202020")));
  b.register("maki", b.box("maki", [1.4, 1.2, 1.4], [1.8, 0.6, 6], b.mat("#584030")));
  b.register("fudakake", b.box("fudakake", [1.0, 1.2, 0.08], [-2.95, 1.6, 8.5], b.mat("#907848")));
  b.register("koukou", b.box("koukou", [1.6, 2.2, 0.2], [0, 1.1, 11.8], b.mat("#181410")));
  b.sign("tk-s", ["入坑者　十二名", "異常なし"], [0.8, 0.4], [0, 2.5, 11.6], Math.PI, { bg: "#080808", fg: "#e0d0a0" });
  b.lamp("tk", [0, 2.7, 4], "#ffb060", 0.16, 6, true);
  b.lamp("tk", [0, 2.7, 9], "#ffa050", 0.14, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kofu", [-1.8, 0, 8], { ...fig, cloth: "#181818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kofu2", [0, 0, 10.8], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
