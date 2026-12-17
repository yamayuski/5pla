import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 牧場の搾乳小屋（x=-5〜5, z=0〜16）。牛房 gyuubou, 搾乳機 sakunyu, 飼料桶 shiryou, 鈴 suzu, 牧場への戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a50");
  const wall = b.mat("#9a8a60");
  const ceil = b.mat("#4a3a18");
  b.room("bk", [0, 0, 8.0], 10, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("gyuubou", b.box("gyuubou", [3.0, 1.4, 0.2], [-2, 0.7, 6], b.mat("#6a4a28")));
  b.register("sakunyu", b.box("sakunyu", [0.8, 1.0, 0.6], [3, 0.5, 4], b.mat("#a0a8a8")));
  b.register("shiryou", b.box("shiryou", [2.0, 0.5, 0.6], [2, 0.25, 10], b.mat("#8a6a30")));
  b.register("suzu", b.box("suzu", [0.2, 0.3, 0.2], [-4, 1.8, 12], b.mat("#c0a030")));
  b.sign("bk-s", ["搾乳小屋", "本日の頭数　二十四頭　（数え直し　禁止）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#806020", fg: "#fff8e0" });
  b.lamp("bk", [0, 3.8, 4.8], "#ffe8a0", 0.09, 6, true);
  b.lamp("bk", [0, 3.8, 11.2], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bk-hito", [0.0, 0, 14.4], { ...fig, cloth: "#080600", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bk-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
