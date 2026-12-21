import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行バスの車内（x=-1.8〜1.8, z=0〜14の細長い車内）。座席 seat, カーテン curtain, 荷物棚 nimotsu, 降車ボタン button, 前方の乗降口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a68");
  const wall = b.mat("#6a6a78");
  const ceil = b.mat("#2a2a34");
  b.room("yb", [0, 0, 7.0], 3.6, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3.6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040406"), { locked: true, interactive: false });
  b.register("seat", b.box("seat", [0.5, 1.0, 0.5], [-1.0, 0.5, 4], b.mat("#404860")));
  b.register("curtain", b.box("curtain", [0.8, 1.4, 0.05], [1.6, 1.2, 6], b.mat("#6a3a3a")));
  b.register("nimotsu", b.box("nimotsu", [1.0, 0.3, 0.5], [-1.5, 1.8, 9], b.mat("#808088")));
  b.register("button", b.box("button", [0.1, 0.1, 0.05], [1.7, 1.6, 11], b.mat("#e04040")));
  b.sign("yb-s", ["夜行バス", "本日の乗客　（二十三名）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#303848", fg: "#c8d8ff" });
  b.lamp("yb", [0, 2.1999999999999997, 4.2], "#c8d0f0", 0.09, 6, true);
  b.lamp("yb", [0, 2.1999999999999997, 9.799999999999999], "#c8d0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 12.5], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
