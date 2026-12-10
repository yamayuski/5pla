import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 茶畑の制御小屋（x=-2.5〜2.5, z=0〜11）。制御盤 seigyo2、温度計 ondo、長靴 nagagutsu、窓 mado4、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c30");
  const wall = b.mat("#68705c");
  const ceil = b.mat("#505848");
  b.room("cf", [0, 0, 5.5], 5, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242820"), { locked: true, interactive: false });
  b.register("seigyo2", b.box("seigyo2", [0.8, 1.2, 0.3], [-2.1, 1.2, 3.5], b.mat("#586058")));
  b.register("ondo", b.box("ondo", [0.2, 0.5, 0.1], [2.45, 1.5, 5], b.mat("#d8d8d0")));
  b.register("nagagutsu", b.box("nagagutsu", [0.5, 0.4, 0.3], [-2.0, 0.2, 8], b.mat("#304030")));
  b.register("mado4", b.box("mado4", [0.05, 1.0, 1.6], [2.45, 1.5, 8], b.mat("#182028")));
  b.sign("cf-s", ["防霜ファン", "遅霜警報　一度"], [0.8, 0.4], [0, 2.1, 10.9], Math.PI, { bg: "#101810", fg: "#c0f0b0" });
  b.lamp("cf", [0, 2.3, 4], "#e0f0d8", 0.12, 6, true);
  b.lamp("cf", [0, 2.3, 8], "#d8e8d0", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsumiko", [1.6, 0, 8], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kirimono", [0, 0, 10.0], { ...fig, cloth: "#a0a8a0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
