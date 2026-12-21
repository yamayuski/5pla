import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山小屋の土間と作業台（x=-2〜2, z=0〜9）。罠の台帳 daicho, くくり罠 wana, 毛皮の壁 kegawa, 薪ストーブ stove, 山道の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a4a");
  const wall = b.mat("#5a4a30");
  const ceil = b.mat("#18120a");
  b.room("kr", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("daicho", b.box("daicho", [0.5, 0.1, 0.4], [-1.7, 0.9, 2.4], b.mat("#d8d0b0")));
  b.register("wana", b.box("wana", [0.8, 0.1, 0.8], [1.2, 0.05, 4.0], b.mat("#505050")));
  b.register("kegawa", b.box("kegawa", [0.1, 1.4, 1.0], [-1.9, 1.2, 5.6], b.mat("#7a5a38")));
  b.register("stove", b.box("stove", [0.7, 0.9, 0.5], [1.5, 0.45, 7.4], b.mat("#303030")));
  b.sign("kr-s", ["小屋", "罠の見回りは　日没前に　終えること"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#18120a", fg: "#ffd890" });
  b.lamp("kr", [0, 2.4, 2.6999999999999997], "#ffd890", 0.09, 6, true);
  b.lamp("kr", [0, 2.4, 6.3], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 7.6], { ...fig, cloth: "#050301", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
