import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 国道の下を通る地下道（x=-2〜2, z=0〜14）。落書き rakugaki, 非常ボタン hijo, ベビーカー stroller, 反射鏡 kagami, 地上への階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6e70");
  const wall = b.mat("#4e5254");
  const ceil = b.mat("#1a1e20");
  b.room("cd", [0, 0, 7.0], 4, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("rakugaki", b.box("rakugaki", [1.6, 1.0, 0.1], [-1.9, 1.3, 3.2], b.mat("#a0b0a0")));
  b.register("hijo", b.box("hijo", [0.3, 0.4, 0.1], [1.9, 1.3, 6.0], b.mat("#c02020")));
  b.register("stroller", b.box("stroller", [0.7, 0.9, 1.0], [-1.0, 0.45, 8.5], b.mat("#605860")));
  b.register("kagami", b.box("kagami", [0.8, 0.8, 0.1], [1.9, 1.8, 11.0], b.mat("#b0c0d0")));
  b.sign("cd-s", ["地下道", "夜間　一人歩きは　避けてください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#1a1e20", fg: "#e0f0ff" });
  b.lamp("cd", [0, 2.4, 4.2], "#e0f0ff", 0.09, 6, true);
  b.lamp("cd", [0, 2.4, 9.799999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cd-hito", [0.0, 0, 12.6], { ...fig, cloth: "#030404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cd-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
