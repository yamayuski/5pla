import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校体育館の投票所（x=-3.5〜3.5, z=0〜12）。記載台 kisai, 投票箱 hako, 受付名簿 meibo, 仕切りの衝立 tsuitate, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80807a");
  const wall = b.mat("#686862");
  const ceil = b.mat("#2c2c28");
  b.room("th", [0, 0, 6.0], 7, 12, 4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kisai", b.box("kisai", [1.2, 1.0, 0.6], [-2.2, 0.5, 3], b.mat("#8a7a60")));
  b.register("hako", b.box("hako", [0.6, 0.9, 0.6], [0.2, 0.45, 6], b.mat("#a0a0a8")));
  b.register("meibo", b.box("meibo", [1.4, 0.8, 0.5], [2.6, 0.4, 4.5], b.mat("#6a5a40")));
  b.register("tsuitate", b.box("tsuitate", [1.4, 1.6, 0.1], [-2.0, 0.8, 8.5], b.mat("#6a6a70")));
  b.sign("th-s", ["投票所", "投票は　本人に　限ります　代理人不可"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c2c28", fg: "#f0f0e0" });
  b.lamp("th", [0, 3.8, 3.5999999999999996], "#f0f0e0", 0.09, 6, true);
  b.lamp("th", [0, 3.8, 8.399999999999999], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("th-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("th-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
