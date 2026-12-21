import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の観測所と百葉箱（x=-2〜2, z=0〜11）。記録計 kiroku, 百葉箱 hyakuyou, 雨量桶 oke, 無線機 musen, 観測所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707870");
  const wall = b.mat("#485048");
  const ceil = b.mat("#04080a");
  b.room("ur", [0, 0, 5.5], 4, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("kiroku", b.box("kiroku", [1.0, 1.0, 0.6], [-1.4, 0.6, 2.8], b.mat("#585850")));
  b.register("hyakuyou", b.box("hyakuyou", [0.8, 1.2, 0.8], [1.3, 0.6, 4.6], b.mat("#d8d8d0")));
  b.register("oke", b.box("oke", [0.7, 0.8, 0.7], [-1.3, 0.4, 6.8], b.mat("#707880")));
  b.register("musen", b.box("musen", [0.8, 0.6, 0.5], [1.3, 0.8, 8.6], b.mat("#303838")));
  b.sign("ur-s", ["観測所", "雨量　ゼロ　記録　紙　に　誰　か　の　文字"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#04080a", fg: "#c0e0f0" });
  b.lamp("ur", [0, 2.4, 3.3], "#c0e0f0", 0.09, 6, true);
  b.lamp("ur", [0, 2.4, 7.699999999999999], "#c0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ur-hito", [0.0, 0, 9.4], { ...fig, cloth: "#000203", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ur-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
