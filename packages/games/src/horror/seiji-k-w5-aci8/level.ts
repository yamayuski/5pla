import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビルの清掃用具庫と廊下（x=-2〜2, z=0〜9）。モップ立て mop, 洗浄バケツ bucket, 点検表 tenken, 用具棚 tana, 廊下側の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#908c80");
  const wall = b.mat("#a09c90");
  const ceil = b.mat("#3a3830");
  b.room("sk", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("mop", b.box("mop", [0.2, 1.6, 1.4], [-1.8, 0.8, 3], b.mat("#807860")));
  b.register("bucket", b.box("bucket", [0.5, 0.5, 0.5], [1.4, 0.25, 4.5], b.mat("#2060a0")));
  b.register("tenken", b.box("tenken", [0.6, 0.8, 0.1], [1.9, 1.6, 6.5], b.mat("#e0e0d0")));
  b.register("tana", b.box("tana", [0.8, 1.8, 0.4], [-1.6, 0.9, 8.3], b.mat("#706858")));
  b.sign("sk-s", ["用具庫", "モップは　本数を　数えて　返却のこと"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#383830", fg: "#e8e8d0" });
  b.lamp("sk", [0, 2.4, 2.6999999999999997], "#e8e8d0", 0.09, 6, true);
  b.lamp("sk", [0, 2.4, 6.3], "#e8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 7.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
