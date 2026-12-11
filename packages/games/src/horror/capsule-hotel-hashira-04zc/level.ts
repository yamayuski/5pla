import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カプセルホテルの寝室フロア（x=-3〜3, z=0〜11）。自分のカプセル pod、隣のカプセル pod2、ロッカー locker4、非常灯 hijoutou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a74");
  const wall = b.mat("#8a8a96");
  const ceil = b.mat("#3e3e4a");
  b.room("cs", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101014"), { locked: true, interactive: false });
  b.register("pod", b.box("pod", [1.2, 1.0, 2.0], [-2.0, 0.5, 3.5], b.mat("#c8c8d0")));
  b.register("pod2", b.box("pod2", [1.2, 1.0, 2.0], [-2.0, 0.5, 6.0], b.mat("#c8c8d0")));
  b.register("locker4", b.box("locker4", [1.2, 1.6, 0.5], [2.4, 0.8, 4], b.mat("#707880")));
  b.register("hijoutou", b.box("hijoutou", [0.4, 0.2, 0.1], [2.9, 2.0, 8], b.mat("#20c060")));
  b.sign("cs-s", ["カプセル", "おやすみの際は　静かに"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#404878", fg: "#ffffff" });
  b.lamp("cs", [0, 2.1999999999999997, 3.3], "#c0d0ff", 0.09, 6, true);
  b.lamp("cs", [0, 2.1999999999999997, 7.699999999999999], "#c0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tonari", [-1.0, 0, 8.6], { ...fig, cloth: "#a0a0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tonari2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
