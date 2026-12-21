import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間保育園の午睡室（x=-3〜3, z=0〜12）。園児用布団 futon, ベビーベッド bed, 連絡帳 renraku, おもちゃ箱 omocha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a60");
  const wall = b.mat("#7a6a70");
  const ceil = b.mat("#2a2028");
  b.room("hi", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080608"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.2, 0.12, 2.0], [-1.8, 0.06, 3.5], b.mat("#e0b8c8")));
  b.register("bed", b.box("bed", [0.8, 0.8, 1.2], [2.3, 0.4, 5.5], b.mat("#d8d0c0")));
  b.register("renraku", b.box("renraku", [0.3, 0.04, 0.2], [-2.4, 0.9, 8.5], b.mat("#c0d8e8")));
  b.register("omocha", b.box("omocha", [0.8, 0.4, 0.6], [2.3, 0.2, 10], b.mat("#e0a040")));
  b.sign("hi-s", ["午睡室", "夜間保育　園児　六名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3c3038", fg: "#ffe0f0" });
  b.lamp("hi", [0, 2.4, 3.5999999999999996], "#ffd0e0", 0.09, 6, true);
  b.lamp("hi", [0, 2.4, 8.399999999999999], "#ffd0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hoiku-hito", [-1.7, 0, 9.6], { ...fig, cloth: "#14101a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hoiku-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
