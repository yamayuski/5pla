import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い合宿所の廊下と大部屋（x=-2〜2, z=0〜12）。名簿の掲示 meibo, 布団の山 futon, 非常ベル hijo, 風呂場の戸 furo, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8987a");
  const wall = b.mat("#8a7a5e");
  const ceil = b.mat("#2e261a");
  b.room("gs", [0, 0, 6.0], 4, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("meibo", b.box("meibo", [0.8, 1.0, 0.1], [-1.9, 1.5, 2.4], b.mat("#e8e0c8")));
  b.register("futon", b.box("futon", [1.8, 0.5, 1.0], [0.6, 0.25, 5.0], b.mat("#7a8aa0")));
  b.register("hijo", b.box("hijo", [0.3, 0.3, 0.15], [1.9, 1.4, 7.2], b.mat("#c02020")));
  b.register("furo", b.box("furo", [0.9, 2.0, 0.1], [-1.9, 1.0, 9.2], b.mat("#8a6a4a")));
  b.sign("gs-s", ["廊下", "消灯　二十二時　点呼　二十二時十分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2e261a", fg: "#f0e0b0" });
  b.lamp("gs", [0, 2.5, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("gs", [0, 2.5, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gs-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
