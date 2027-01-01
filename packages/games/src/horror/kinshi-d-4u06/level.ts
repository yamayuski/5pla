import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の動物園の獣舎（x=-3〜3, z=0〜13）。檻 ori, 餌箱 esabako, 飼育日誌 nisshi, 懐中灯掛け kakeru, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a4a");
  const wall = b.mat("#8a8a78");
  const ceil = b.mat("#141410");
  b.room("kd", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("ori", b.box("ori", [2.0, 2.0, 0.2], [-2.0, 1.0, 5.0], b.mat("#404040")));
  b.register("esabako", b.box("esabako", [0.8, 0.5, 0.6], [2.2, 0.25, 7.0], b.mat("#7a5a3a")));
  b.register("nisshi", b.box("nisshi", [0.5, 0.1, 0.4], [0.0, 0.9, 3.0], b.mat("#a08860")));
  b.register("kakeru", b.box("kakeru", [0.2, 0.6, 0.2], [2.6, 1.2, 10.0], b.mat("#303030")));
  b.sign("kd-s", ["獣舎", "夜間巡回　点検済み　のみ　入室可"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#141410", fg: "#d8e8c0" });
  b.lamp("kd", [0, 2.8, 3.9], "#d8e8c0", 0.09, 6, true);
  b.lamp("kd", [0, 2.8, 9.1], "#d8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kd-hito", [0.0, 0, 11.4], { ...fig, cloth: "#040403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kd-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
