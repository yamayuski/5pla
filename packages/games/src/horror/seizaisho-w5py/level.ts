import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山の製材所（x=-5〜5, z=0〜16）。丸太の山 logs-1〜3（register、円柱）、帯のこ saw（register）、
 * 作業台 bench、出口 exit-door。人影 sawyer は帯のこの陰、stack は丸太の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#7a6a4a");
  const ceil = b.mat("#4a3a2a");
  b.room("mill", [0, 0, 8], 10, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.4, [0, 1.2, 2.1], wall);
  b.door("exit-door", [-0.6, 0, 0], 1.2, 2.1, 0, b.mat("#6a5a40"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.register("logs-" + (i + 1), b.cylinder("logs-" + (i + 1), 3.0, 0.7, [-3.5 + i * 0.8, 0.4, 5 + i * 0.1], b.mat("#8a6a40"), { collide: false }));
  }
  b.register("saw", b.box("saw", [1.0, 1.8, 3], [3.2, 0.9, 9], b.mat("#6a707a")));
  b.box("bench", [3, 0.9, 0.8], [-2.5, 0.45, 12], b.mat("#9a8458"));
  b.sign("count", ["本日の入荷　丸太　十二本", "検収済"], [1.4, 0.5], [0, 1.8, 15.9], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("danger", ["危険　刃に触れるな"], [1.0, 0.3], [4.95, 1.6, 7], -Math.PI / 2, { bg: "#d03030", fg: "#fff" });
  b.lamp("mill", [-2, 3.2, 5], "#ffe8c0", 0.45, 10, true);
  b.lamp("mill", [2, 3.2, 12], "#ffe0b0", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sawyer", [2.2, 0, 9], { ...fig, cloth: "#c88a30" }, false).rotation.y = -Math.PI / 2;
  b.figure("stack", [-3.0, 0, 7.5], { ...fig, cloth: "#202018", height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
