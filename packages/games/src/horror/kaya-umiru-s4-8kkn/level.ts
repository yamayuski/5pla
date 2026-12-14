import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い農家の寝室（x=-3〜3, z=0〜10）。蚊帳 kaya, 蚊取り線香 katori, 扇風機 senpuki, 仏壇 butsudan, 縁側の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#9a8a68");
  const ceil = b.mat("#4a3e28");
  b.room("ky", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#070604"), { locked: true, interactive: false });
  b.register("kaya", b.box("kaya", [2.4, 1.8, 2.6], [0, 0.9, 3.5], b.mat("#e8e8d8")));
  b.register("katori", b.box("katori", [0.15, 0.05, 0.15], [2.3, 0.05, 2], b.mat("#4a6a3a")));
  b.register("senpuki", b.box("senpuki", [0.35, 0.6, 0.3], [-2.4, 0.3, 5], b.mat("#608898")));
  b.register("butsudan", b.box("butsudan", [1.0, 1.6, 0.5], [0, 0.8, 9.6], b.mat("#2a1a10")));
  b.sign("ky-s", ["祖父母の家", "蚊帳の外には　出ない"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#6a5a38", fg: "#f0e8c0" });
  b.lamp("ky", [0, 2.4, 3.0], "#e8d8a8", 0.09, 6, true);
  b.lamp("ky", [0, 2.4, 7.0], "#e8d8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [2.2, 0, 6.8], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
