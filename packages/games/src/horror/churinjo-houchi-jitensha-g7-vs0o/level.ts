import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 自転車保管所（x=-4〜4, z=0〜14）。自転車の列 jitensha, 札の掲示板 fuda, 管理小屋 koya, 錆びた籠 kago, 出口のフェンス exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707070");
  const wall = b.mat("#808080");
  const ceil = b.mat("#404040");
  b.room("hj", [0, 0, 7.0], 8, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("jitensha", b.box("jitensha", [3.0, 1.0, 0.6], [-2.0, 0.5, 3], b.mat("#808080")));
  b.register("fuda", b.box("fuda", [1.0, 1.0, 0.1], [3.5, 1.4, 6], b.mat("#d0d0c0")));
  b.register("koya", b.box("koya", [2.0, 2.2, 1.4], [2.5, 1.1, 10], b.mat("#7a7a70")));
  b.register("kago", b.box("kago", [0.5, 0.4, 0.4], [-3.0, 0.6, 8], b.mat("#6a4a30")));
  b.sign("hj-s", ["保管所", "放置自転車　撤去品　（保管期限　迫る）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#404848", fg: "#f0f8f0" });
  b.lamp("hj", [0, 3.4, 4.2], "#d8e8e8", 0.09, 6, true);
  b.lamp("hj", [0, 3.4, 9.799999999999999], "#d8e8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hj-hito", [0.0, 0, 12.5], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hj-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
