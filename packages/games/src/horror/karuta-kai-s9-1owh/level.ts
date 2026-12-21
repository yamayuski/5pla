import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の和室（x=-3〜3, z=0〜11）。畳の札 fuda, 読み手の座布団 zabuton, 掛け軸 kakejiku, 火鉢 hibachi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706040");
  const wall = b.mat("#807050");
  const ceil = b.mat("#3a3020");
  b.room("kr", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [1.6, 0.05, 1.2], [0, 0.03, 3.5], b.mat("#e8e0c8")));
  b.register("zabuton", b.box("zabuton", [0.7, 0.1, 0.7], [-1.6, 0.06, 7], b.mat("#703030")));
  b.register("kakejiku", b.box("kakejiku", [0.7, 1.2, 0.05], [2.9, 1.6, 5.5], b.mat("#c0b080")));
  b.register("hibachi", b.box("hibachi", [0.7, 0.5, 0.7], [2.2, 0.25, 8.5], b.mat("#403020")));
  b.sign("kr-s", ["和室", "競技かるた　（お手つき　三回で　失格）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#483820", fg: "#fff4d0" });
  b.lamp("kr", [0, 2.4, 3.3], "#fff0c0", 0.09, 6, true);
  b.lamp("kr", [0, 2.4, 7.699999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
