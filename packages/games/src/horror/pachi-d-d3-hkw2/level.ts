import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** パチンコ店の島とカウンター（x=-3〜3, z=0〜13）。台列 dai, 景品カウンター keihin, ドル箱 dorubako, 呼び出しランプ lamp, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403048");
  const wall = b.mat("#504058");
  const ceil = b.mat("#181020");
  b.room("pd", [0, 0, 6.5], 6, 13, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010003"), { locked: true, interactive: false });
  b.register("dai", b.box("dai", [0.6, 1.8, 4.0], [-2.4, 0.9, 5], b.mat("#a02090")));
  b.register("keihin", b.box("keihin", [1.4, 1.0, 0.6], [2.0, 0.5, 3], b.mat("#c0a060")));
  b.register("dorubako", b.box("dorubako", [0.5, 0.3, 0.4], [1.8, 0.15, 8], b.mat("#303030")));
  b.register("lamp", b.box("lamp", [0.2, 0.3, 0.2], [-1.4, 1.8, 10], b.mat("#e02020")));
  b.sign("pd-s", ["パチンコ店", "閉店後の　玉の音には　応じない"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#301030", fg: "#f8c8f0" });
  b.lamp("pd", [0, 2.8, 3.9], "#f0a0e0", 0.09, 6, true);
  b.lamp("pd", [0, 2.8, 9.1], "#f0a0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pd-hito", [0.0, 0, 11.4], { ...fig, cloth: "#050206", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pd-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
