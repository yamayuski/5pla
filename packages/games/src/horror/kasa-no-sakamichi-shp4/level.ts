import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雨の住宅地の坂道（x=-3〜3, z=0〜12）。電柱 denchu3, カーブミラー mirror3, 自販機 jihanki3, 側溝 koukou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4048");
  const wall = b.mat("#4a4a50");
  const ceil = b.mat("#2a2c30");
  b.room("kz", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04050a"), { locked: true, interactive: false });
  b.register("denchu3", b.box("denchu3", [0.4, 4.0, 0.4], [-2.4, 2.0, 4], b.mat("#5a4a3a")));
  b.register("mirror3", b.box("mirror3", [0.8, 0.8, 0.1], [2.8, 2.4, 6], b.mat("#d0a020")));
  b.register("jihanki3", b.box("jihanki3", [0.8, 1.8, 0.8], [-2.4, 0.9, 8], b.mat("#3a6a8a")));
  b.register("koukou", b.box("koukou", [0.4, 0.05, 3.0], [2.2, 0.02, 8], b.mat("#1a1a1a")));
  b.sign("kz-s", ["坂道", "雨天時　路面注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#5a6a7a", fg: "#ffffff" });
  b.lamp("kz", [0, 4.8, 3.5999999999999996], "#a0b0c8", 0.09, 6, true);
  b.lamp("kz", [0, 4.8, 8.399999999999999], "#a0b0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sasu", [1.6, 0, 9.8], { ...fig, cloth: "#1a1a1a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sasu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
