import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 畦道の見回り小屋（x=-3〜3, z=0〜11）。水門 suimon, 長靴 nagagutsu, 提灯 chochin, 水位表 suii, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5848");
  const wall = b.mat("#5a6858");
  const ceil = b.mat("#202820");
  b.room("mt", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a06"), { locked: true, interactive: false });
  b.register("suimon", b.box("suimon", [0.8, 0.6, 0.3], [-2.2, 0.3, 3], b.mat("#706048")));
  b.register("nagagutsu", b.box("nagagutsu", [0.5, 0.5, 0.3], [2.5, 0.25, 4.8], b.mat("#304028")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [-2.5, 1.6, 7.5], b.mat("#d08030")));
  b.register("suii", b.box("suii", [0.2, 1.2, 0.05], [2.9, 1.2, 9], b.mat("#d0d0c0")));
  b.sign("mt-s", ["見回り小屋", "水位　適正　夜間巡視"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304030", fg: "#e0ffe8" });
  b.lamp("mt", [0, 2.3, 3.3], "#a8e0b0", 0.09, 6, true);
  b.lamp("mt", [0, 2.3, 7.699999999999999], "#a8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mizu-kage", [-1.6, 0, 8.6], { ...fig, cloth: "#101810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizu-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
