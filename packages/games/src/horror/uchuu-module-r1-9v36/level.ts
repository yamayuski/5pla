import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 宇宙ステーションの与圧モジュール（x=-1.5〜1.5, z=0〜10）。ラック rakku, 実験装置 jikken, 窓 mado, 通信パネル tsushin, 次のハッチ exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d4d8");
  const wall = b.mat("#a8acb0");
  const ceil = b.mat("#e0e4e8");
  b.room("uc", [0, 0, 5.0], 3, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("rakku", b.box("rakku", [0.5, 1.8, 1.4], [-1.2, 0.9, 3], b.mat("#b8bcc0")));
  b.register("jikken", b.box("jikken", [0.6, 0.6, 0.6], [1.1, 0.9, 5], b.mat("#6080a0")));
  b.register("mado", b.box("mado", [0.1, 0.7, 0.7], [1.45, 1.5, 7], b.mat("#102040")));
  b.register("tsushin", b.box("tsushin", [0.4, 0.5, 0.2], [-1.3, 1.3, 8.4], b.mat("#303840")));
  b.sign("uc-s", ["モジュール", "船外活動中　ハッチ開放禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d06020", fg: "#101010" });
  b.lamp("uc", [0, 2.4, 3.0], "#d8f0ff", 0.09, 6, true);
  b.lamp("uc", [0, 2.4, 7.0], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("uc-hito", [0.0, 0, 8.6], { ...fig, cloth: "#c8c8c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uc-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
