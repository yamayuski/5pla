import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 輸入食材店の量り売り棚（x=-3〜3, z=0〜11）。秤 hakari, 豆の棚 mame, 値札 nefuda, 冷蔵庫 reizou, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#5a4a30");
  b.room("km", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("hakari", b.box("hakari", [0.6, 0.8, 0.6], [-2.0, 0.4, 3], b.mat("#c0c0c0")));
  b.register("mame", b.box("mame", [1.2, 1.4, 0.5], [2.4, 0.7, 5], b.mat("#806040")));
  b.register("nefuda", b.box("nefuda", [0.4, 0.3, 0.05], [-2.8, 1.3, 8], b.mat("#f0f0d0")));
  b.register("reizou", b.box("reizou", [1.4, 1.8, 0.7], [1.5, 0.9, 10.4], b.mat("#d0d8e0")));
  b.sign("km-s", ["量り売り", "重さ　ぴったり　お量りします"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#ffe8b0" });
  b.lamp("km", [0, 2.8, 3.3], "#fff0d0", 0.09, 6, true);
  b.lamp("km", [0, 2.8, 7.699999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
