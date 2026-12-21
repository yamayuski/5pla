import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 階段下の物置（x=-2〜2, z=0〜14 の細く長い空間、天井は階段の裏で低い）。段ボール box-a/b/c（register）、
 * 古い扇風機 fan（register）、懐中電灯棚 shelf、出口 exit-door。人影 child は奥、parent は入口側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a44");
  const wall = b.mat("#8a7a62");
  const ceil = b.mat("#4a3a2a");
  b.room("closet", [0, 0, 7], 4, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a5a3a"), { locked: true, interactive: false });
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    b.register("box-" + names[i], b.box("box-" + names[i], [0.9, 0.9, 0.8], [i % 2 === 0 ? -1.2 : 1.2, 0.45, 4 + i * 3], b.mat("#b89a68")));
  }
  b.register("fan", b.cylinder("fan", 1.0, 0.5, [0, 0.5, 12.4], b.mat("#8a9aaa")));
  b.box("shelf", [0.3, 1.6, 2.0], [-1.85, 0.8, 9], b.mat("#5a4a30"));
  b.sign("memo", ["扇風機", "奥　右"], [0.6, 0.3], [1.95, 1.5, 3], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("closet", [0, 2.3, 3], "#ffe8b0", 0.3, 6, true);
  b.lamp("closet", [0, 2.3, 9], "#ffe8b0", 0.2, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("child", [0, 0, 13.2], { ...fig, cloth: "#e8e0d0", height: 0.7 }, false).rotation.y = Math.PI;
  b.figure("parent", [0, 0, 2.6], { ...fig, cloth: "#3a3a40", height: 1.05 }, false).rotation.y = 0;
  return {};
};
