import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 養鶏場の鶏舎の通路（x=-2〜2, z=0〜13）。鶏の檻 ori, 卵選別機 senbetsu, 餌箱 esa, 換気扇 kanki, 鶏舎の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#5a4a30");
  const ceil = b.mat("#0a0804");
  b.room("tm", [0, 0, 6.5], 4, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("ori", b.box("ori", [1.4, 1.4, 0.8], [-1.5, 0.7, 2.4], b.mat("#8a8a80")));
  b.register("senbetsu", b.box("senbetsu", [1.2, 1.0, 0.8], [1.6, 0.5, 5.0], b.mat("#a0a098")));
  b.register("esa", b.box("esa", [1.0, 0.4, 0.6], [-1.6, 0.2, 7.6], b.mat("#7a5a30")));
  b.register("kanki", b.box("kanki", [0.8, 0.8, 0.1], [1.8, 2.0, 10.0], b.mat("#606060")));
  b.sign("tm-s", ["鶏舎", "立入禁止　衛生管理"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0a0804", fg: "#f0d890" });
  b.lamp("tm", [0, 2.5999999999999996, 3.9], "#f0d890", 0.09, 6, true);
  b.lamp("tm", [0, 2.5999999999999996, 9.1], "#f0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tm-hito", [0.0, 0, 11.4], { ...fig, cloth: "#030201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tm-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
