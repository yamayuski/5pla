import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の墓地の水汲み場（x=-3〜3, z=0〜13）。水場 mizuba, 柄杓掛け hishaku, 卒塔婆 sotoba, 石灯籠 toro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4638");
  const wall = b.mat("#4a5644");
  const ceil = b.mat("#1a2018");
  b.room("om", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("mizuba", b.box("mizuba", [1.6, 0.8, 0.8], [-2.0, 0.4, 3], b.mat("#707870")));
  b.register("hishaku", b.box("hishaku", [1.4, 0.3, 0.1], [2.4, 1.6, 5], b.mat("#8a6a3a")));
  b.register("sotoba", b.box("sotoba", [0.2, 2.2, 0.05], [-2.6, 1.1, 8], b.mat("#c8c0a0")));
  b.register("toro", b.box("toro", [0.6, 1.4, 0.6], [2.3, 0.7, 10], b.mat("#808880")));
  b.sign("om-s", ["水汲み場", "お水は　お墓参りの方に　限ります"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2a3a2a", fg: "#c0e8c8" });
  b.lamp("om", [0, 2.8, 3.9], "#b0e0c0", 0.09, 6, true);
  b.lamp("om", [0, 2.8, 9.1], "#b0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("om-hito", [0.0, 0, 11.8], { ...fig, cloth: "#050806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("om-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
