import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の集会室（x=-3〜3, z=0〜12）。笹 sasa, 短冊箱 tanzaku, 折り鶴の山 orizuru, 天の川の飾り amanogawa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506890");
  const wall = b.mat("#7088b0");
  const ceil = b.mat("#283048");
  b.room("tn", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c18"), { locked: true, interactive: false });
  b.register("sasa", b.box("sasa", [0.6, 2.4, 0.6], [-2.4, 1.2, 3.5], b.mat("#4a7a38")));
  b.register("tanzaku", b.box("tanzaku", [0.5, 0.3, 0.4], [2.5, 0.9, 4.5], b.mat("#e8d8a0")));
  b.register("orizuru", b.box("orizuru", [0.8, 0.5, 0.8], [-2.3, 0.25, 8], b.mat("#e08060")));
  b.register("amanogawa", b.box("amanogawa", [2.0, 0.3, 0.1], [0, 2.4, 11.5], b.mat("#a0b0f0")));
  b.sign("tn-s", ["集会室", "七夕まつり　お疲れさま"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3858a0", fg: "#f0f4ff" });
  b.lamp("tn", [0, 2.6999999999999997, 3.5999999999999996], "#fff0d0", 0.09, 6, true);
  b.lamp("tn", [0, 2.6999999999999997, 8.399999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hoshi-h", [1.6, 0, 9.4], { ...fig, cloth: "#c0c8f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hoshi-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
