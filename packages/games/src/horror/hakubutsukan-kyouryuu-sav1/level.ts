import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 自然史博物館の恐竜展示室（x=-3.5〜3.5, z=0〜12）。恐竜の化石 kyoryu, 展示ケース case3, 解説パネル panel2, 順路ロープ rope, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a78");
  const wall = b.mat("#6a6a58");
  const ceil = b.mat("#4a4a3a");
  b.room("ky", [0, 0, 6.0], 7, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("kyoryu", b.box("kyoryu", [1.4, 2.8, 3.4], [0.0, 1.4, 6.5], b.mat("#d8d0b0")));
  b.register("case3", b.box("case3", [1.2, 1.0, 0.8], [-2.8, 0.5, 4], b.mat("#a0c0c8")));
  b.register("panel2", b.box("panel2", [1.0, 0.8, 0.1], [2.8, 1.4, 4], b.mat("#304050")));
  b.register("rope", b.box("rope", [0.1, 0.9, 2.0], [-2.6, 0.45, 9], b.mat("#a02020")));
  b.sign("ky-s", ["展示室", "恐竜の時代　白亜紀"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a5a3a", fg: "#ffffff" });
  b.lamp("ky", [0, 4.8, 3.5999999999999996], "#e0e0c0", 0.09, 6, true);
  b.lamp("ky", [0, 4.8, 8.399999999999999], "#e0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gakugei", [2.0, 0, 10.0], { ...fig, cloth: "#2a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gakugei2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
