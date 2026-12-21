import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水族館の展示潜水艇の内部（x=-3〜3, z=0〜10）。小窓 komado, 水深計 suishin, バルブ valve, 酸素ボンベ bombe, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a5a68");
  const wall = b.mat("#5a7a88");
  const ceil = b.mat("#223a48");
  b.room("ss", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040a10"), { locked: true, interactive: false });
  b.register("komado", b.box("komado", [0.7, 0.7, 0.1], [-1.9, 1.3, 4], b.mat("#2a7aa0")));
  b.register("suishin", b.box("suishin", [0.5, 0.5, 0.1], [1.9, 1.4, 5], b.mat("#c0c0a0")));
  b.register("valve", b.box("valve", [0.4, 0.4, 0.3], [-1.8, 0.8, 7], b.mat("#8a6a30")));
  b.register("bombe", b.box("bombe", [0.3, 1.2, 0.3], [1.7, 0.6, 8], b.mat("#6a8a98")));
  b.sign("ss-s", ["潜水艇", "耐圧殻　展示用　出航不可"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a6a9a", fg: "#ffffff" });
  b.lamp("ss", [0, 2.1999999999999997, 3.0], "#a0e0ff", 0.09, 6, true);
  b.lamp("ss", [0, 2.1999999999999997, 7.0], "#a0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaiju", [0.8, 0, 8.4], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaiju2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
