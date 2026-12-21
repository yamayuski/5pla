import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鉄道模型の部屋（x=-3〜3, z=0〜11）。ジオラマ diorama, 操作盤 kontoro, 車両棚 sharyo, 工作机 kosaku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#a89a78");
  const ceil = b.mat("#5a4a2e");
  b.room("dh", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#161008"), { locked: true, interactive: false });
  b.register("diorama", b.box("diorama", [2.6, 0.7, 3.0], [-0.2, 0.35, 5], b.mat("#4a6a3a")));
  b.register("kontoro", b.box("kontoro", [0.4, 0.2, 0.3], [2.4, 0.95, 3.5], b.mat("#404040")));
  b.register("sharyo", b.box("sharyo", [0.4, 1.6, 1.4], [2.8, 0.8, 7.5], b.mat("#7a6a4a")));
  b.register("kosaku", b.box("kosaku", [1.2, 0.8, 0.7], [-2.2, 0.4, 8.5], b.mat("#8a6a40")));
  b.sign("dh-s", ["模型室", "走らせたら、必ず止めること"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#6a5a2a", fg: "#fff4d8" });
  b.lamp("dh", [0, 2.4, 3.3], "#ffe8b8", 0.09, 6, true);
  b.lamp("dh", [0, 2.4, 7.699999999999999], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyojin", [1.2, 0, 9.4], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyojin2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
