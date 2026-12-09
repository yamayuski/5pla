import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 仮設住宅の通路（x=-2〜2, z=0〜20 の細長い通路、片側に玄関）。玄関 door-1〜4（register）、表札 name-1〜4、
 * 玄関灯、出口の門 gate。人影 resident は玄関の前、behind は通路の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a76");
  const wall = b.mat("#b8b8b0");
  const ceil = b.mat("#8a8a84");
  b.room("row", [0, 0, 10], 4, 20, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.0], wall);
  b.door("gate", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#4a5a5a"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    const z = 4 + i * 4;
    b.register("door-" + (i + 1), b.box("door-" + (i + 1), [0.08, 2.0, 0.9], [-1.96, 1.0, z], b.mat("#6a7a8a"), { collide: false }));
    b.sign("name-" + (i + 1), ["山田"], [0.3, 0.15], [-1.94, 1.7, z], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  }
  b.sign("notice", ["仮設住宅　入居者募集終了", "夜間の立入は管理人まで"], [1.2, 0.5], [0, 1.7, 19.9], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("row", [0, 2.4, 4], "#ffe8c0", 0.35, 7, true);
  b.lamp("row", [0, 2.4, 12], "#ffe8c0", 0.35, 7, true).light.setEnabled(false);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("resident", [-1.4, 0, 12], { ...fig, cloth: "#605a50" }, false).rotation.y = Math.PI / 2;
  b.figure("behind", [0, 0, 18.5], { ...fig, cloth: "#101010", height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
