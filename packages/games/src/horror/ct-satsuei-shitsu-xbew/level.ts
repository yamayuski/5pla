import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** CT撮影室（x=-3〜3, z=0〜11）。CT装置 ctsoh, 操作卓 sosa2, 防護衣 boigo, 鉛のドア namari, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8d0");
  const wall = b.mat("#e0e8f0");
  const ceil = b.mat("#9098a0");
  b.room("ct", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14181c"), { locked: true, interactive: false });
  b.register("ctsoh", b.box("ctsoh", [1.6, 1.8, 1.0], [0, 0.9, 4.5], b.mat("#d8e0e8")));
  b.register("sosa2", b.box("sosa2", [1.2, 0.9, 0.6], [2.4, 0.45, 3], b.mat("#606870")));
  b.register("boigo", b.box("boigo", [0.5, 1.4, 0.3], [-2.7, 0.8, 6.5], b.mat("#606068")));
  b.register("namari", b.box("namari", [0.1, 2.0, 1.0], [2.95, 1.0, 8.5], b.mat("#808890")));
  b.sign("ct-s", ["撮影室", "撮影中　立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#e0a020", fg: "#201800" });
  b.lamp("ct", [0, 2.5999999999999996, 3.3], "#e0f4ff", 0.09, 6, true);
  b.lamp("ct", [0, 2.5999999999999996, 7.699999999999999], "#e0f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja5", [-1.2, 0, 9.2], { ...fig, cloth: "#b0b8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja6", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
