import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人駅のホーム（x=-3〜3, z=0〜14）。点字案内板 tenji、ベンチ bench4、自販機 jihanki、白線の柵 saku2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e64");
  const wall = b.mat("#7a828a");
  const ceil = b.mat("#383c42");
  b.room("tb", [0, 0, 7.0], 6, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0e10"), { locked: true, interactive: false });
  b.register("tenji", b.box("tenji", [0.8, 0.6, 0.1], [-2.7, 1.2, 3], b.mat("#d0b020")));
  b.register("bench4", b.box("bench4", [1.6, 0.5, 0.5], [2.2, 0.25, 5], b.mat("#586070")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [-2.4, 0.9, 8], b.mat("#2050a0")));
  b.register("saku2", b.box("saku2", [0.1, 1.0, 4.0], [2.9, 0.5, 10], b.mat("#a0a8b0")));
  b.sign("tb-s", ["ホーム", "白線の内側　点字ブロックの内側"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e0b020", fg: "#202020" });
  b.lamp("tb", [0, 3.4, 4.2], "#c8e0f0", 0.09, 6, true);
  b.lamp("tb", [0, 3.4, 9.799999999999999], "#c8e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sentaku", [0.0, 0, 11.2], { ...fig, cloth: "#202428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sentaku2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
