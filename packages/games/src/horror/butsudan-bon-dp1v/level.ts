import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 田舎の家の仏間（x=-3〜3, z=0〜9）。仏壇 altar（register）、遺影 photo-1〜4（壁）、
 * 線香 incense（register）、障子の出口 exit-door。人影 granny は座布団、stand は廊下側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89868");
  const wall = b.mat("#c8b898");
  const ceil = b.mat("#6a5a40");
  b.room("room", [0, 0, 4.5], 6, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#d8cca8"), { locked: true, interactive: false });
  b.register("altar", b.box("altar", [2.0, 1.4, 0.8], [0, 0.7, 8.4], b.mat("#2a1a10")));
  b.register("incense", b.box("incense", [0.2, 0.1, 0.2], [0, 1.45, 8.1], b.mat("#c8a860"), { collide: false }));
  for (let i = 0; i < 4; i++) {
    b.sign("photo-" + (i + 1), ["", ""], [0.4, 0.55], [-1.5 + i * 1.0, 2.0, 8.95], Math.PI, { bg: i === 3 ? "#bdb8ad" : "#d8d0c0", fg: i === 3 ? "#bdb8ad" : "#d8d0c0" });
  }
  b.sign("memo", ["初盆", "お供えは　午後九時に"], [0.9, 0.4], [-2.95, 1.5, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("room", [0, 2.3, 4], "#ffe0a0", 0.45, 8, true);
  b.lamp("room", [0, 2.3, 7.5], "#ffd890", 0.4, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("granny", [-1.8, 0, 6], { ...fig, cloth: "#6a5a6a", height: 0.9 }, false).rotation.y = Math.PI / 2;
  b.figure("stand", [0, 0, 8.0], { ...fig, cloth: "#101010", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
