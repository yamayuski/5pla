import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ジムの更衣室とシャワー室（x=-3〜3, z=0〜12）。鏡 kagami, ロッカー locker2, ベンチ bench3, シャワー shower2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d8");
  const wall = b.mat("#9aa4ae");
  const ceil = b.mat("#b0b8c0");
  b.room("kg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0c"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [3.0, 1.8, 0.1], [-0.5, 1.6, 1.2], b.mat("#a0b0c0")));
  b.register("locker2", b.box("locker2", [0.5, 1.8, 1.6], [2.7, 0.9, 5], b.mat("#5a6a7a")));
  b.register("bench3", b.box("bench3", [0.5, 0.4, 1.8], [-2.0, 0.2, 6.5], b.mat("#8a6a4a")));
  b.register("shower2", b.box("shower2", [0.9, 2.0, 0.9], [2.3, 1.0, 9], b.mat("#9ab0b8")));
  b.sign("kg-s", ["更衣室", "閉館作業　チェックリスト"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#40607a", fg: "#ffffff" });
  b.lamp("kg", [0, 2.8, 3.5999999999999996], "#e8f0ff", 0.09, 6, true);
  b.lamp("kg", [0, 2.8, 8.399999999999999], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jibun", [1.6, 0, 9.4], { ...fig, cloth: "#1a1a1a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jibun2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
