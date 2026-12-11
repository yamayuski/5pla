import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空き部屋（x=-3〜3, z=0〜11）。段ボール dambo, 押入れ oshiire, 壁の傷 kizu, 鍵の束 kagi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0b0");
  const wall = b.mat("#e8e0d0");
  const ceil = b.mat("#a09888");
  b.room("hk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c18"), { locked: true, interactive: false });
  b.register("dambo", b.box("dambo", [0.6, 0.5, 0.5], [-2.2, 0.25, 4], b.mat("#b09060")));
  b.register("oshiire", b.box("oshiire", [1.4, 1.8, 0.6], [2.2, 0.9, 8.5], b.mat("#d0c8b0")));
  b.register("kizu", b.box("kizu", [0.6, 0.5, 0.05], [-2.9, 1.2, 7], b.mat("#908878")));
  b.register("kagi", b.box("kagi", [0.2, 0.05, 0.1], [2.4, 0.05, 4], b.mat("#c0b060")));
  b.sign("hk-s", ["空き部屋", "退去立会い　明朝十時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#6a8a9a", fg: "#ffffff" });
  b.lamp("hk", [0, 2.4, 3.3], "#f8f0e0", 0.09, 6, true);
  b.lamp("hk", [0, 2.4, 7.699999999999999], "#f8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zanshi", [-1.6, 0, 9.4], { ...fig, cloth: "#a8a498", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zanshi2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
