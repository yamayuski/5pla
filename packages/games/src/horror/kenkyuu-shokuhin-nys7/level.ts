import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 食品工場の検査室（x=-3〜3, z=0〜12）。検出機 kenshutsu, ベルトコンベア konbea, 白衣掛け hakui, 廃棄箱 haiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#889098");
  const ceil = b.mat("#303438");
  b.room("ksh", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0c"), { locked: true, interactive: false });
  b.register("kenshutsu", b.box("kenshutsu", [1.2, 1.2, 1.4], [-1.8, 0.6, 3.5], b.mat("#a0a8b0")));
  b.register("konbea", b.box("konbea", [0.6, 0.8, 5.0], [2.2, 0.4, 6], b.mat("#808890")));
  b.register("hakui", b.box("hakui", [0.5, 1.6, 0.3], [-2.7, 0.8, 8], b.mat("#e8e8e8")));
  b.register("haiki", b.box("haiki", [0.7, 0.6, 0.6], [-2.3, 0.3, 10], b.mat("#305040")));
  b.sign("ksh-s", ["検査室", "異物　警報　作動中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406070", fg: "#f0ffff" });
  b.lamp("ksh", [0, 2.8, 3.5999999999999996], "#e8f8ff", 0.09, 6, true);
  b.lamp("ksh", [0, 2.8, 8.399999999999999], "#e8f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hakui-hito", [1.6, 0, 10.0], { ...fig, cloth: "#e8e8f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hakui-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
