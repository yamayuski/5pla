import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空港税関の押収品倉庫（x=-3〜3, z=0〜11）。木箱 kibako、押収台帳 daichou、X線装置 xsen、鑑定台 kantei、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6c6c60");
  const wall = b.mat("#8c8c80");
  const ceil = b.mat("#504e44");
  b.room("zk", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1c18"), { locked: true, interactive: false });
  b.register("kibako", b.box("kibako", [1.2, 1.0, 1.0], [-2.2, 0.5, 4], b.mat("#8a6a3a")));
  b.register("daichou", b.box("daichou", [0.5, 0.04, 0.4], [2.2, 0.95, 3], b.mat("#e8e0c8")));
  b.register("xsen", b.box("xsen", [1.4, 1.2, 0.8], [2.2, 0.6, 6.5], b.mat("#505860")));
  b.register("kantei", b.box("kantei", [1.4, 0.9, 0.7], [-2.0, 0.45, 8], b.mat("#a0a090")));
  b.sign("zk-s", ["押収品倉庫", "持出　厳禁"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a02020", fg: "#ffffff" });
  b.lamp("zk", [0, 2.8, 3.3], "#e8e8d0", 0.09, 6, true);
  b.lamp("zk", [0, 2.8, 7.699999999999999], "#e8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryokousha", [1.8, 0, 8.8], { ...fig, cloth: "#605848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryokousha2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
