import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 気球の係留場（x=-2.5〜2.5, z=0〜10）。ゴンドラ gondola, バーナー burner, 係留ロープ rope, 風向計 kazamuki, 搭乗口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505a48");
  const wall = b.mat("#3a4a30");
  const ceil = b.mat("#10141a");
  b.room("kk", [0, 0, 5.0], 5, 10, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("gondola", b.box("gondola", [1.2, 0.9, 1.2], [0.0, 0.45, 4], b.mat("#a07040")));
  b.register("burner", b.box("burner", [0.4, 0.6, 0.4], [-1.5, 0.3, 6], b.mat("#808080")));
  b.register("rope", b.box("rope", [0.1, 1.2, 0.1], [1.8, 0.6, 7], b.mat("#d0b080")));
  b.register("kazamuki", b.box("kazamuki", [0.1, 2.0, 0.1], [-2.0, 1.0, 2], b.mat("#c04040")));
  b.sign("kk-s", ["係留場", "搭乗前点検　風速　0　を確認"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#304020", fg: "#f0ffe0" });
  b.lamp("kk", [0, 3.8, 3.0], "#ffd0a0", 0.09, 6, true);
  b.lamp("kk", [0, 3.8, 7.0], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
