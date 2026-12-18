import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 林道入口の管理小屋（x=-2〜2, z=0〜11）。ゲートの鍵箱 kagi, 入林届の帳面 chou, 無線機 musen, 薪ストーブ stove, 戸口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605038");
  const wall = b.mat("#706048");
  const ceil = b.mat("#2a2218");
  b.room("rz", [0, 0, 5.5], 4, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kagi", b.box("kagi", [0.6, 0.7, 0.2], [-1.7, 1.3, 3], b.mat("#505848")));
  b.register("chou", b.box("chou", [0.8, 0.1, 0.5], [1.5, 0.9, 5], b.mat("#c0a878")));
  b.register("musen", b.box("musen", [0.5, 0.4, 0.4], [-1.6, 1.0, 7.5], b.mat("#303030")));
  b.register("stove", b.box("stove", [0.7, 0.9, 0.7], [1.5, 0.45, 9.5], b.mat("#3a3030")));
  b.sign("rz-s", ["管理小屋", "入林者は　全員　戻るまで　帳面に残す"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#382a18", fg: "#f0e0b0" });
  b.lamp("rz", [0, 2.4, 3.3], "#f0d8a0", 0.09, 6, true);
  b.lamp("rz", [0, 2.4, 7.699999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rz-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rz-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
