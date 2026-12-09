import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 展望台（x=-4〜4, z=0〜20）。手すり rail、双眼鏡 binoculars（register）、案内板 info（register）、
 * 滝の見える開口（z=20）、出口 exit-door。人影 viewer は手すりの先、wet は滝の飛沫の中。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#2a3a32");
  const ceil = b.mat("#06080e");
  b.room("deck", [0, 0, 10], 8, 20, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a5a"), { locked: true, interactive: false });
  b.box("rail", [7, 1.0, 0.1], [0, 0.5, 18], b.mat("#8a8a8a"));
  const fall = b.box("fall", [4, 4, 0.05], [0, 2.0, 19.8], b.mat("#c0d8e8"));
  fall.isPickable = false;
  b.register("binoculars", b.box("binoculars", [0.4, 0.4, 0.5], [-1.5, 1.2, 16], b.mat("#2a2a2e")));
  b.register("info", b.box("info", [1.2, 0.8, 0.1], [3.9, 1.3, 7], b.mat("#e8e0c8")));
  b.sign("info-text", ["滝の由来", "落差　四十八メートル"], [1.1, 0.7], [3.84, 1.3, 7], -Math.PI / 2, { bg: "#e8e0c8", fg: "#222" });
  b.sign("warn", ["転落注意", "夜間 立入禁止"], [1.4, 0.5], [-3.95, 1.8, 6], Math.PI / 2, { bg: "#e8c020", fg: "#c02020" });
  b.lamp("deck", [0, 4.3, 5], "#c0d8ff", 0.3, 9, true);
  b.lamp("deck", [0, 4.3, 13], "#c0d8ff", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("viewer", [2.0, 0, 17.2], { ...fig, cloth: "#3a3a40" }, false).rotation.y = Math.PI;
  b.figure("wet", [0, 0, 19.0], { ...fig, skin: "#a8b0b0", cloth: "#10202a", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
