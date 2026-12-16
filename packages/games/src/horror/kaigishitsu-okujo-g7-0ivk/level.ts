import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋上塔屋（x=-2〜2, z=0〜8）。給水タンク tank, 配管バルブ valve, 鍵箱 kagi, フェンスの窓 mado, 階段室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585860");
  const wall = b.mat("#686870");
  const ceil = b.mat("#282830");
  b.room("gr", [0, 0, 4.0], 4, 8, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("tank", b.box("tank", [1.2, 1.6, 1.2], [-1.2, 0.8, 2.5], b.mat("#8090a0")));
  b.register("valve", b.box("valve", [0.3, 0.3, 0.3], [1.6, 0.9, 3.5], b.mat("#a04030")));
  b.register("kagi", b.box("kagi", [0.4, 0.4, 0.15], [-1.9, 1.4, 5.0], b.mat("#305030")));
  b.register("mado", b.box("mado", [0.9, 0.9, 0.05], [1.9, 1.5, 6.5], b.mat("#405060")));
  b.sign("gr-s", ["屋上", "塔屋　関係者以外　立入禁止"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#a09020", fg: "#201800" });
  b.lamp("gr", [0, 2.4, 2.4], "#a0c0e0", 0.09, 6, true);
  b.lamp("gr", [0, 2.4, 5.6], "#a0c0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gr-hito", [0.0, 0, 6.5], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gr-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
