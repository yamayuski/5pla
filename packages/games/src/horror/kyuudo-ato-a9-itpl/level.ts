import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 弓道場（x=-2〜2, z=0〜14）。矢立て yatate, 的 mato, 神棚 kamidana, 矢取り道 yatori, 控えの戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7048");
  const wall = b.mat("#9a8058");
  const ceil = b.mat("#483820");
  b.room("ky", [0, 0, 7.0], 4, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("yatate", b.box("yatate", [0.4, 0.8, 0.3], [-1.7, 0.4, 2.5], b.mat("#403020")));
  b.register("mato", b.box("mato", [0.6, 0.6, 0.1], [0.0, 1.0, 12.6], b.mat("#f0f0e0")));
  b.register("kamidana", b.box("kamidana", [0.8, 0.5, 0.4], [1.8, 2.2, 5.0], b.mat("#d0b080")));
  b.register("yatori", b.box("yatori", [0.5, 0.1, 3.0], [-1.5, 0.05, 8.0], b.mat("#706040")));
  b.sign("ky-s", ["弓道場", "射場　無言　にて　礼を尽くすこと"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#201810", fg: "#f0e0b0" });
  b.lamp("ky", [0, 3.0, 4.2], "#ffe0a0", 0.09, 6, true);
  b.lamp("ky", [0, 3.0, 9.799999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 12.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
