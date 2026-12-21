import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホテルの従業員用エレベーターホール（x=-3〜3, z=0〜11）。清掃カート cart、階数ボタン kaisuB、リネン庫 linen、客室の鍵束 kagi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a5a50");
  const wall = b.mat("#9a7a6c");
  const ceil = b.mat("#4a3028");
  b.room("el", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#140c0a"), { locked: true, interactive: false });
  b.register("cart", b.box("cart", [0.9, 1.0, 0.5], [-2.2, 0.5, 3], b.mat("#a0a0a0")));
  b.register("kaisuB", b.box("kaisuB", [0.3, 0.5, 0.1], [2.8, 1.3, 4], b.mat("#c0c0b0")));
  b.register("linen", b.box("linen", [1.4, 2.0, 0.6], [-2.2, 1.0, 8], b.mat("#e8e8e0")));
  b.register("kagi", b.box("kagi", [0.3, 0.2, 0.1], [2.8, 1.4, 8], b.mat("#d0b050")));
  b.sign("el-s", ["従業員用", "客室階　立入制限"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#802020", fg: "#ffffff" });
  b.lamp("el", [0, 2.5, 3.3], "#ffd8b0", 0.09, 6, true);
  b.lamp("el", [0, 2.5, 7.699999999999999], "#ffd8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bellboy", [1.0, 0, 8.8], { ...fig, cloth: "#702020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bellboy2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
