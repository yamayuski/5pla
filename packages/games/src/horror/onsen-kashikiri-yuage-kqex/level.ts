import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山あいの宿の貸切風呂の脱衣所（x=-3〜3, z=0〜11）。脱衣かご kago, 体重計 taijuu, 鏡 kagami, 湯気の戸 yuge, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6048");
  const wall = b.mat("#7a7050");
  const ceil = b.mat("#241c10");
  b.room("ok", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [0.7, 0.2, 0.5], [-2.2, 0.4, 3], b.mat("#c8a860")));
  b.register("taijuu", b.box("taijuu", [0.5, 0.1, 0.5], [2.3, 0.05, 5], b.mat("#e8e8e0")));
  b.register("kagami", b.box("kagami", [0.9, 1.2, 0.04], [-2.9, 1.5, 7.5], b.mat("#b0c0c8")));
  b.register("yuge", b.box("yuge", [1.2, 2.0, 0.1], [2.0, 1.0, 9.8], b.mat("#a0b8c0")));
  b.sign("ok-s", ["脱衣所", "貸切　六十分"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#3c3418", fg: "#fff0c0" });
  b.lamp("ok", [0, 2.4, 3.3], "#ffe0a8", 0.09, 6, true);
  b.lamp("ok", [0, 2.4, 7.699999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onsen-hito", [-1.5, 0, 8.6], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onsen-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
