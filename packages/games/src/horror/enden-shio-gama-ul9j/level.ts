import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 塩田の釜屋（x=-3〜3, z=0〜11）。釜 kama2, 塩俵 shiotawara, 薪 maki3, 海水樽 taru, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706c60");
  const wall = b.mat("#908c80");
  const ceil = b.mat("#383428");
  b.room("ed", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a06"), { locked: true, interactive: false });
  b.register("kama2", b.box("kama2", [1.6, 0.8, 1.6], [-1.8, 0.4, 3.5], b.mat("#505048")));
  b.register("shiotawara", b.box("shiotawara", [0.8, 0.6, 0.8], [2.4, 0.3, 5], b.mat("#e0e0d0")));
  b.register("maki3", b.box("maki3", [0.8, 0.7, 0.6], [-2.4, 0.35, 8], b.mat("#7a5830")));
  b.register("taru", b.box("taru", [0.7, 0.9, 0.7], [2.3, 0.45, 9], b.mat("#605040")));
  b.sign("ed-s", ["釜屋", "塩焚き中　火気厳禁"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#909080", fg: "#202018" });
  b.lamp("ed", [0, 2.5999999999999996, 3.3], "#fff0d0", 0.09, 6, true);
  b.lamp("ed", [0, 2.5999999999999996, 7.699999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shiohito", [1.7, 0, 9.2], { ...fig, cloth: "#d8d8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shiohito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
