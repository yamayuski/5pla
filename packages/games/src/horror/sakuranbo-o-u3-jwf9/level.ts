import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 果樹園の見張り小屋と園内（x=-3〜3, z=0〜13）。鈴の紐 suzu, 脚立 kyatatsu, 収穫籠 kago, 見張り台 mihari, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506040");
  const wall = b.mat("#607050");
  const ceil = b.mat("#202818");
  b.room("so2", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010200"), { locked: true, interactive: false });
  b.register("suzu", b.box("suzu", [0.1, 1.6, 0.1], [-2.4, 0.8, 3], b.mat("#c0a040")));
  b.register("kyatatsu", b.box("kyatatsu", [0.7, 2.0, 0.6], [2.2, 1.0, 5], b.mat("#908060")));
  b.register("kago", b.box("kago", [0.6, 0.4, 0.6], [-2.0, 0.2, 8], b.mat("#a07030")));
  b.register("mihari", b.box("mihari", [1.2, 0.4, 1.2], [2.2, 0.2, 10.5], b.mat("#705830")));
  b.sign("so2-s", ["見張り小屋", "鈴が止まったら　その方を　見るな"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#283018", fg: "#f0e0a8" });
  b.lamp("so2", [0, 3.1999999999999997, 3.9], "#e8d8a0", 0.09, 6, true);
  b.lamp("so2", [0, 3.1999999999999997, 9.1], "#e8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("so2-hito", [0.0, 0, 11.6], { ...fig, cloth: "#060803", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("so2-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
