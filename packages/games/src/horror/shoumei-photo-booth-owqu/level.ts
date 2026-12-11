import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** モールの夜間通路の証明写真ボックス（x=-3〜3, z=0〜10）。撮影ボックス booth、料金投入口 coin、出力口 shutsu、案内ポスター poster、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#78788a");
  const wall = b.mat("#9a9aae");
  const ceil = b.mat("#50506a");
  b.room("sh", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14141c"), { locked: true, interactive: false });
  b.register("booth", b.box("booth", [1.4, 2.2, 1.4], [-1.8, 1.1, 4], b.mat("#403848")));
  b.register("coin", b.box("coin", [0.3, 0.4, 0.2], [-0.8, 1.2, 3.2], b.mat("#c0b090")));
  b.register("shutsu", b.box("shutsu", [0.4, 0.2, 0.2], [-0.8, 0.9, 3.2], b.mat("#808080")));
  b.register("poster", b.box("poster", [0.9, 1.2, 0.1], [2.8, 1.6, 6], b.mat("#e0d0c0")));
  b.sign("sh-s", ["証明写真", "三枚撮影　七百円"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#6060c0", fg: "#ffffff" });
  b.lamp("sh", [0, 2.8, 3.0], "#d0d0ff", 0.09, 6, true);
  b.lamp("sh", [0, 2.8, 7.0], "#d0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shashin", [1.4, 0, 7.4], { ...fig, cloth: "#303040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shashin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
