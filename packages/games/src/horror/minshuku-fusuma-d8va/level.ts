import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 民宿の大広間（x=-3.5〜3.5, z=0〜11）。布団 futon、襖 fusuma、床の間 toko、行灯 andon2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#c0b090");
  const ceil = b.mat("#a09070");
  b.room("mnk", [0, 0, 5.5], 7, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#604830"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.0, 0.25, 2.0], [-1.5, 0.12, 4], b.mat("#d8d0e0")));
  b.register("fusuma", b.box("fusuma", [0.1, 1.8, 1.8], [3.45, 0.9, 6], b.mat("#e0d8c0")));
  b.register("toko", b.box("toko", [1.2, 0.2, 0.6], [-3.1, 0.1, 8], b.mat("#503828")));
  b.register("andon2", b.cylinder("andon2", 0.25, 0.7, [1.5, 0.35, 3], b.mat("#e8d8a0")));
  b.sign("kake", ["掛け軸", "無　"], [0.5, 0.9], [-3.45, 1.6, 8], Math.PI / 2, { bg: "#d8c8a0", fg: "#201008" });
  b.lamp("mnk", [0, 2.3, 4], "#ffd890", 0.18, 7, true);
  b.lamp("mnk", [0, 2.3, 8], "#ffc878", 0.15, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guest", [3.0, 0, 7.8], { ...fig, cloth: "#d0c8b8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nine", [0, 0, 10.2], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
