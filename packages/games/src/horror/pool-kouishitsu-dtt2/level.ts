import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市民プールの更衣室（x=-3〜3, z=0〜10）。ロッカー列 locker6、ベンチ bench6、ドライヤー dryer4、プールへの扉の窓 pool9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4890a0");
  const wall = b.mat("#a8d8e0");
  const ceil = b.mat("#306878");
  b.room("pr", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#102830"), { locked: true, interactive: false });
  b.register("locker6", b.box("locker6", [3.0, 1.9, 0.5], [0, 0.95, 3.5], b.mat("#487080")));
  b.register("bench6", b.box("bench6", [2.0, 0.45, 0.4], [-1.0, 0.22, 6], b.mat("#c0a880")));
  b.register("dryer4", b.box("dryer4", [0.4, 0.3, 0.2], [2.7, 1.3, 7.5], b.mat("#d0d0d0")));
  b.register("pool9", b.box("pool9", [1.4, 1.2, 0.05], [0, 1.4, 9.85], b.mat("#60b8d0")));
  b.sign("pr-s", ["遊泳禁止", "閉館後は立入禁止"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("pr", [0, 2.4, 3], "#d8f0f4", 0.1, 6, true);
  b.lamp("pr", [0, 2.4, 7], "#c8e8f0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mizu", [2.2, 0, 8.2], { ...fig, cloth: "#304c58", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizu2", [0, 0, 9.2], { ...fig, cloth: "#0c1c24", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
