import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 発掘現場の仮設テントと試掘溝（x=-3〜3, z=0〜11）。土器片の作業台 doki, 試掘溝の縁 mizo, 測量ポール pole, 保管箱 hako, 道路への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7e60");
  const wall = b.mat("#6a5e44");
  const ceil = b.mat("#14120c");
  b.room("is", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("doki", b.box("doki", [1.6, 0.8, 0.8], [-2.0, 0.4, 2.8], b.mat("#9a8060")));
  b.register("mizo", b.box("mizo", [2.0, 0.1, 0.6], [1.6, 0.05, 5.0], b.mat("#4a3e28")));
  b.register("pole", b.box("pole", [0.1, 2.0, 0.1], [-2.4, 1.0, 7.0], b.mat("#e03020")));
  b.register("hako", b.box("hako", [0.8, 0.5, 0.6], [2.0, 0.25, 8.6], b.mat("#b89860")));
  b.sign("is-s", ["発掘現場", "出土品は　無断で　持ち帰らないこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#14120c", fg: "#f0e0b0" });
  b.lamp("is", [0, 3.0, 3.3], "#f0e0b0", 0.09, 6, true);
  b.lamp("is", [0, 3.0, 7.699999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("is-hito", [0.0, 0, 9.6], { ...fig, cloth: "#030200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("is-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
