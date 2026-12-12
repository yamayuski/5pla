import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 吹きガラス工房（x=-3〜3, z=0〜11）。溶解炉 kama, 吹き竿 sao, 作品棚 sakuhin, 徐冷炉 jorei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4038");
  const wall = b.mat("#7a5a50");
  const ceil = b.mat("#3a2822");
  b.room("gk", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0806"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [1.4, 1.6, 1.0], [-2.0, 0.8, 3.5], b.mat("#a03018")));
  b.register("sao", b.box("sao", [0.1, 0.1, 2.0], [2.7, 1.0, 5], b.mat("#8a8a90")));
  b.register("sakuhin", b.box("sakuhin", [0.4, 1.6, 1.8], [2.7, 0.8, 8], b.mat("#a0c0d0")));
  b.register("jorei", b.box("jorei", [1.0, 0.9, 0.8], [-2.3, 0.45, 8], b.mat("#6a6a70")));
  b.sign("gk-s", ["工房", "溶解炉　火気注意"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#d04020", fg: "#ffffff" });
  b.lamp("gk", [0, 3.0, 3.3], "#ff9858", 0.09, 6, true);
  b.lamp("gk", [0, 3.0, 7.699999999999999], "#ff9858", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hitogata", [1.6, 0, 9.0], { ...fig, cloth: "#a8d0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hitogata2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
