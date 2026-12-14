import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い一軒家の浴室と脱衣所（x=-2.5〜2.5, z=0〜9）。湯船 yubune, 給湯パネル kyuutou, 曇った鏡 kagami, 洗い桶 oke, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9a98");
  const wall = b.mat("#a0b0a8");
  const ceil = b.mat("#586060");
  b.room("oi", [0, 0, 4.5], 5, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0a"), { locked: true, interactive: false });
  b.register("yubune", b.box("yubune", [1.6, 0.6, 1.0], [-1.4, 0.3, 5], b.mat("#b0c0c0")));
  b.register("kyuutou", b.box("kyuutou", [0.3, 0.2, 0.05], [2.4, 1.3, 3], b.mat("#e0e0d0")));
  b.register("kagami", b.box("kagami", [0.8, 0.8, 0.05], [2.4, 1.4, 6.5], b.mat("#c8d4d8")));
  b.register("oke", b.box("oke", [0.3, 0.15, 0.3], [0.5, 0.08, 3.5], b.mat("#e0b050")));
  b.sign("oi-s", ["浴室", "追い焚き中　四十一度"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#607070", fg: "#ffffe8" });
  b.lamp("oi", [0, 2.1999999999999997, 2.6999999999999997], "#ffffe8", 0.09, 6, true);
  b.lamp("oi", [0, 2.1999999999999997, 6.3], "#ffffe8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oi-hito", [-1.4, 0, 7.8], { ...fig, cloth: "#101414", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oi-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
