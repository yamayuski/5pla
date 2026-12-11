import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 考古資料館の作業室（x=-3〜3, z=0〜10）。作業台 sagyodai、土器 doki9、発掘日誌 nisshi, 収蔵庫の扉 shuuzo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7c7058");
  const wall = b.mat("#9c9072");
  const ceil = b.mat("#5c5240");
  b.room("hb", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c10"), { locked: true, interactive: false });
  b.register("sagyodai", b.box("sagyodai", [2.0, 0.9, 1.0], [0, 0.45, 4], b.mat("#a09070")));
  b.register("doki9", b.cylinder("doki9", 0.3, 0.5, [0.4, 1.15, 4], b.mat("#b07848")));
  b.register("nisshi", b.box("nisshi", [0.5, 0.05, 0.4], [-2.4, 0.92, 6], b.mat("#e0d4b0")));
  b.register("shuuzo", b.box("shuuzo", [1.2, 2.2, 0.1], [1.6, 1.1, 9.85], b.mat("#404438")));
  b.sign("hk-s", ["出土品　整理中", "無断持出禁止"], [0.8, 0.4], [-1.0, 2.3, 9.9], Math.PI, { bg: "#403820", fg: "#f0e0a8" });
  b.lamp("hb", [0, 2.5, 3], "#e8d8a8", 0.1, 5, true);
  b.lamp("hb", [0, 2.5, 7], "#d8c898", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hakkutsu", [-2.2, 0, 8.4], { ...fig, cloth: "#302818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hakkutsu2", [0, 0, 9.2], { ...fig, cloth: "#0c0804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
