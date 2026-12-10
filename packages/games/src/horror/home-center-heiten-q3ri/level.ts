import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホームセンターの売り場（x=-4〜4, z=0〜14）。園芸棚 garden、工具棚 tools2、鏡コーナー mirror2、レジ reji、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505050");
  const wall = b.mat("#b8b8b0");
  const ceil = b.mat("#c8c8c0");
  b.room("hcl", [0, 0, 7.0], 8, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383838"), { locked: true, interactive: false });
  b.register("garden", b.box("garden", [1.2, 1.6, 0.5], [-3.5, 0.8, 4], b.mat("#587048")));
  b.register("tools2", b.box("tools2", [1.6, 1.8, 0.5], [3.5, 0.9, 7], b.mat("#a07038")));
  b.register("mirror2", b.box("mirror2", [1.2, 1.6, 0.05], [-3.9, 1.5, 9], b.mat("#a0b0b8")));
  b.register("reji", b.box("reji", [1.4, 1.0, 0.7], [0, 0.5, 13], b.mat("#404848")));
  b.sign("hc-s", ["お客様に", "お知らせいたします"], [0.8, 0.4], [0, 2.6, 13.9], Math.PI, { bg: "#102040", fg: "#ffffff" });
  b.lamp("hcl", [0, 3.0, 4], "#f8f8ff", 0.3, 9, true);
  b.lamp("hcl", [0, 3.0, 10], "#f0f0f8", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku3", [3.2, 0, 10], { ...fig, cloth: "#605850", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tencho", [0, 0, 13.2], { ...fig, cloth: "#203040", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
