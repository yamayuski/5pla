import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の天文台のドーム（x=-3〜3, z=0〜10）。望遠鏡 boenkyou、観測記録 kansoku2、ドーム操作盤 domeban、星図 seizu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303844");
  const wall = b.mat("#485060");
  const ceil = b.mat("#202830");
  b.room("tn", [0, 0, 5.0], 6, 10, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1018"), { locked: true, interactive: false });
  b.register("boenkyou", b.box("boenkyou", [0.8, 2.0, 2.0], [0, 1.0, 5], b.mat("#9098a0")));
  b.register("kansoku2", b.box("kansoku2", [0.5, 0.04, 0.4], [-2.2, 0.95, 3], b.mat("#e8e8e0")));
  b.register("domeban", b.box("domeban", [0.6, 1.0, 0.4], [2.4, 0.5, 4], b.mat("#406080")));
  b.register("seizu", b.box("seizu", [1.6, 1.2, 0.05], [0, 1.8, 9.8], b.mat("#101830")));
  b.sign("tn-s", ["ドーム", "観測中　白色灯禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#401020", fg: "#ff8080" });
  b.lamp("tn", [0, 3.8, 3.0], "#a0b8f0", 0.09, 6, true);
  b.lamp("tn", [0, 3.8, 7.0], "#a0b8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kansokusha", [-1.8, 0, 8.6], { ...fig, cloth: "#202028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kansokusha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
