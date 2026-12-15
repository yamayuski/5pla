import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の天文台のドーム内（x=-3〜3, z=0〜11）。望遠鏡 boenkyo, 星図 seizu, 観測ノート note, 赤いライト akarai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2e3a");
  const wall = b.mat("#1a1e2a");
  const ceil = b.mat("#12151e");
  b.room("tb2", [0, 0, 5.5], 6, 11, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("boenkyo", b.box("boenkyo", [0.5, 2.0, 0.5], [0, 1.0, 5], b.mat("#404860")));
  b.register("seizu", b.box("seizu", [1.2, 0.8, 0.05], [-2.9, 1.6, 4], b.mat("#202850")));
  b.register("note", b.box("note", [0.5, 0.1, 0.4], [1.2, 0.9, 6], b.mat("#d0c8a0")));
  b.register("akarai", b.box("akarai", [0.2, 0.2, 0.2], [2.6, 1.0, 8], b.mat("#a01010")));
  b.sign("tb2-s", ["ドーム", "観測中は　白色灯　禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303450", fg: "#d0d8ff" });
  b.lamp("tb2", [0, 3.8, 3.3], "#a0b0ff", 0.09, 6, true);
  b.lamp("tb2", [0, 3.8, 7.699999999999999], "#a0b0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tb2-hito", [0.0, 0, 9.5], { ...fig, cloth: "#04060c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tb2-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
