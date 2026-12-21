import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 資源回収センターの選別室（x=-3〜3, z=0〜13）。ベルトコンベア belt, 廃品の山 haihin, 磁選機 jisen, 操作盤 sousa2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c58");
  const wall = b.mat("#787c78");
  const ceil = b.mat("#2c2e2c");
  b.room("rc", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("belt", b.box("belt", [1.0, 0.8, 4.0], [-1.8, 0.4, 5], b.mat("#303030")));
  b.register("haihin", b.box("haihin", [1.4, 0.9, 1.0], [2.1, 0.45, 4], b.mat("#706858")));
  b.register("jisen", b.box("jisen", [0.9, 1.2, 0.8], [2.3, 0.6, 8], b.mat("#606a70")));
  b.register("sousa2", b.box("sousa2", [0.6, 1.0, 0.4], [-2.5, 0.5, 10], b.mat("#a08030")));
  b.sign("rc-s", ["選別室", "稼働停止　清掃中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#608050", fg: "#ffffff" });
  b.lamp("rc", [0, 3.1999999999999997, 3.9], "#e0f0d0", 0.09, 6, true);
  b.lamp("rc", [0, 3.1999999999999997, 9.1], "#e0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sentakusha", [1.6, 0, 10.8], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sentakusha2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
