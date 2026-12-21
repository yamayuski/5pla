import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い旅館の廊下と客室（x=-3〜3, z=0〜13）。布団 futon, 枕屏風 byobu, 押入れ oshiire, 行灯 andon, 玄関の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#907858");
  const wall = b.mat("#604828");
  const ceil = b.mat("#0a0604");
  b.room("ry", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.6, 0.3, 2.0], [-1.8, 0.15, 3.0], b.mat("#d8d0c0")));
  b.register("byobu", b.box("byobu", [2.0, 1.6, 0.1], [2.0, 0.8, 5.8], b.mat("#a08060")));
  b.register("oshiire", b.box("oshiire", [1.4, 2.0, 0.8], [-2.2, 1.0, 8.0], b.mat("#806040")));
  b.register("andon", b.box("andon", [0.4, 0.8, 0.4], [2.2, 0.4, 10.0], b.mat("#e0b060")));
  b.sign("ry-s", ["客室廊下", "お客様　は　就寝　中　です　お静かに"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0a0604", fg: "#ffd890" });
  b.lamp("ry", [0, 2.5999999999999996, 3.9], "#ffd890", 0.09, 6, true);
  b.lamp("ry", [0, 2.5999999999999996, 9.1], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ry-hito", [0.0, 0, 11.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ry-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
