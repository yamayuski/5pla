import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホテルの個室サウナと脱衣室（x=-2〜2, z=0〜9）。砂時計 sunadokei, 温度計 ondokei, ストーブ stove, ベンチ bench2, サウナ室の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a07840");
  const wall = b.mat("#8a6030");
  const ceil = b.mat("#1c1008");
  b.room("sa", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("sunadokei", b.box("sunadokei", [0.2, 0.3, 0.2], [1.6, 1.4, 3.0], b.mat("#d8c8a0")));
  b.register("ondokei", b.box("ondokei", [0.2, 0.5, 0.1], [-1.9, 1.6, 4.6], b.mat("#c0b090")));
  b.register("stove", b.box("stove", [0.9, 0.8, 0.9], [1.5, 0.4, 6.4], b.mat("#403830")));
  b.register("bench2", b.box("bench2", [1.2, 0.5, 2.0], [-1.3, 0.5, 7.2], b.mat("#c09860")));
  b.sign("sa-s", ["サウナ室", "砂時計は　一回まで　十二分で　お出ください"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#1c1008", fg: "#ffc880" });
  b.lamp("sa", [0, 2.4, 2.6999999999999997], "#ffc880", 0.09, 6, true);
  b.lamp("sa", [0, 2.4, 6.3], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sa-hito", [0.0, 0, 7.8], { ...fig, cloth: "#050302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sa-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
