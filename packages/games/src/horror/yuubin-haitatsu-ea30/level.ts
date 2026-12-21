import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便局の区分室（x=-3〜3, z=0〜10）。区分棚 kubun、郵便物の山 yuubin、配達バイク haitatsu、切手の金庫 kinko4、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80806c");
  const wall = b.mat("#a0a088");
  const ceil = b.mat("#686854");
  b.room("yh", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242418"), { locked: true, interactive: false });
  b.register("kubun", b.box("kubun", [2.4, 1.8, 0.5], [-1.5, 0.9, 4], b.mat("#506070")));
  b.register("yuubin", b.box("yuubin", [0.8, 0.6, 0.6], [1.8, 0.3, 4], b.mat("#e8d8a8")));
  b.register("haitatsu", b.box("haitatsu", [0.6, 1.0, 1.6], [2.3, 0.5, 7], b.mat("#c82020")));
  b.register("kinko4", b.box("kinko4", [0.7, 0.9, 0.5], [-2.4, 0.45, 8.5], b.mat("#383c3c")));
  b.sign("yh-s", ["〒　区分室", "誤配に　ご注意"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#d82020", fg: "#ffffff" });
  b.lamp("yh", [0, 2.5, 3], "#e8e8d0", 0.1, 6, true);
  b.lamp("yh", [0, 2.5, 7], "#e0e0c8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haitatsu-nin", [2.3, 0, 8.8], { ...fig, cloth: "#303028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haitatsu-nin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
