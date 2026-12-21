import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 凍った湖の上のテント（x=-2.5〜2.5, z=0〜9）。氷穴 anaA, 釣り座 isu, ストーブ sutobu, クーラーボックス kura, テントの出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8c4d0");
  const wall = b.mat("#c8d4e0");
  const ceil = b.mat("#8090a0");
  b.room("wk", [0, 0, 4.5], 5, 9, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("anaA", b.box("anaA", [0.4, 0.05, 0.4], [-1.0, 0.03, 3], b.mat("#0a1018")));
  b.register("isu", b.box("isu", [0.5, 0.4, 0.5], [1.2, 0.2, 2.5], b.mat("#505860")));
  b.register("sutobu", b.box("sutobu", [0.5, 0.6, 0.5], [-1.8, 0.3, 5.5], b.mat("#803020")));
  b.register("kura", b.box("kura", [0.7, 0.4, 0.4], [1.8, 0.2, 7], b.mat("#406080")));
  b.sign("wk-s", ["ワカサギ釣りテント", "氷厚　十二センチ　（本日の釣果　0）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#304860", fg: "#e8f8ff" });
  b.lamp("wk", [0, 2.0, 2.6999999999999997], "#e0f4ff", 0.09, 6, true);
  b.lamp("wk", [0, 2.0, 6.3], "#e0f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("wk-hito", [0.0, 0, 7.8], { ...fig, cloth: "#080c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("wk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
