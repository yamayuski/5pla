import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の布団部屋（x=-2.5〜2.5, z=0〜11）。布団の山 futon, 枕棚 makura, 行灯 andon, 帳簿 chobo, 廊下の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09070");
  const wall = b.mat("#b0a080");
  const ceil = b.mat("#403828");
  b.room("rk", [0, 0, 5.5], 5, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.6, 1.6, 1.2], [-1.6, 0.8, 3], b.mat("#e0e0d8")));
  b.register("makura", b.box("makura", [0.5, 1.6, 1.2], [2.2, 0.8, 5], b.mat("#806040")));
  b.register("andon", b.box("andon", [0.4, 0.8, 0.4], [-2.0, 0.4, 7.5], b.mat("#e0c880")));
  b.register("chobo", b.box("chobo", [0.8, 0.1, 0.5], [1.8, 0.9, 9.5], b.mat("#604830")));
  b.sign("rk-s", ["布団部屋", "敷布団の数　常に　十"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#fff0c0" });
  b.lamp("rk", [0, 2.5, 3.3], "#ffe0a8", 0.09, 6, true);
  b.lamp("rk", [0, 2.5, 7.699999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rk-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
