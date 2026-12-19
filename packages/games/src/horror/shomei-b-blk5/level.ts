import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前通路の証明写真ブースと周辺（x=-2〜2, z=0〜9）。撮影ブース booth, 出力口 slot, ベンチ bench, 時計 clock, 改札口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707074");
  const wall = b.mat("#58585c");
  const ceil = b.mat("#202024");
  b.room("sh", [0, 0, 4.5], 4, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("booth", b.box("booth", [1.0, 2.0, 1.0], [-1.0, 1.0, 3.5], b.mat("#304050")));
  b.register("slot", b.box("slot", [0.4, 0.2, 0.1], [-1.0, 0.8, 2.95], b.mat("#101010")));
  b.register("bench", b.box("bench", [1.4, 0.4, 0.5], [1.2, 0.2, 6.0], b.mat("#5a4a3a")));
  b.register("clock", b.box("clock", [0.6, 0.6, 0.1], [0.0, 2.4, 8.9], b.mat("#d0d0c0")));
  b.sign("sh-s", ["駅前", "写真を　お忘れ　ないように"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#202024", fg: "#e0f0ff" });
  b.lamp("sh", [0, 2.5999999999999996, 2.6999999999999997], "#e0f0ff", 0.09, 6, true);
  b.lamp("sh", [0, 2.5999999999999996, 6.3], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 7.6], { ...fig, cloth: "#050508", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
