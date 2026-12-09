import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * アパートの六畳間（x=-2〜2, z=0〜7）。エアコン ac（register、奥壁の高所）、リモコン remote（register）、
 * ベッド bed、設定温度表示 temp、窓 curtain、出口 exit-door。人影 lurker はカーテンの陰、drop はエアコンの下。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#e0dccc");
  const ceil = b.mat("#eceae0");
  b.room("room", [0, 0, 3.5], 4, 7, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#c8bca0"), { locked: true, interactive: false });
  b.register("ac", b.box("ac", [1.0, 0.3, 0.25], [0, 2.1, 6.85], b.mat("#f4f4f4"), { collide: false }));
  b.register("remote", b.box("remote", [0.1, 0.03, 0.2], [-1.2, 0.45, 5], b.mat("#222222"), { collide: false }));
  b.box("bed", [1.0, 0.45, 2.0], [-1.1, 0.23, 5.4], b.mat("#6a7a9a"));
  b.sign("temp", ["設定　26℃"], [0.4, 0.15], [0, 1.8, 6.85], Math.PI, { bg: "#101820", fg: "#4af", glow: 0.9 });
  b.sign("curtain", ["", ""], [1.6, 1.6], [1.0, 1.4, 6.9], Math.PI, { bg: "#7a8a6a", fg: "#7a8a6a" });
  b.sign("calendar", ["8月", "×　×　×　×"], [0.5, 0.6], [-1.95, 1.5, 3], Math.PI / 2, { bg: "#f4f0e0", fg: "#a22" });
  b.lamp("room", [0, 2.2, 3], "#fff4e0", 0.5, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("lurker", [1.0, 0, 6.6], { ...fig, cloth: "#403838", longHair: true }, false).rotation.y = Math.PI;
  b.figure("drop", [0, 0, 6.0], { ...fig, cloth: "#c8d4e0", longHair: true, height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
