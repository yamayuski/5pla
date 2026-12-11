import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観光バスの車内（x=-1.5〜1.5, z=0〜13）。名簿 meibo9、車内マイク guidemic、最後列の席 saigo、カーテン curtain9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#504058");
  const wall = b.mat("#706080");
  const ceil = b.mat("#382c40");
  b.room("kb", [0, 0, 6.5], 3, 13, 2.3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14101c"), { locked: true, interactive: false });
  b.register("meibo9", b.box("meibo9", [0.4, 0.05, 0.3], [0.5, 0.85, 2.5], b.mat("#e8e0d0")));
  b.register("guidemic", b.cylinder("guidemic", 0.04, 0.25, [-0.4, 1.1, 3], b.mat("#202020")));
  b.register("saigo", b.box("saigo", [1.2, 0.5, 0.5], [0, 0.4, 12.2], b.mat("#503860")));
  b.register("curtain9", b.box("curtain9", [0.05, 0.9, 2.0], [1.45, 1.4, 7], b.mat("#403050")));
  b.sign("kb-s", ["夜行貸切バス", "乗車　23名"], [0.7, 0.35], [0, 2.0, 12.9], Math.PI, { bg: "#302040", fg: "#f0d8ff" });
  b.lamp("kb", [0, 2.1, 3], "#d0b0f0", 0.08, 5, true);
  b.lamp("kb", [0, 2.1, 8], "#c0a0e0", 0.06, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku4", [0.9, 0, 9.4], { ...fig, cloth: "#282030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku5", [0, 0, 12.2], { ...fig, cloth: "#0c0810", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
