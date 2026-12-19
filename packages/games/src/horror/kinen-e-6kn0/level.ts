import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い写真館のスタジオと現像室（x=-2〜2, z=0〜10）。三脚のカメラ camera, 背景布 haikei, 現像液の棚 genzo, 額の壁 gaku, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8868");
  const wall = b.mat("#7a6a4a");
  const ceil = b.mat("#2a2014");
  b.room("kn", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("camera", b.box("camera", [0.5, 1.4, 0.5], [-1.4, 0.7, 2.6], b.mat("#303030")));
  b.register("haikei", b.box("haikei", [1.8, 2.2, 0.1], [0.0, 1.1, 4.2], b.mat("#6a7a9a")));
  b.register("genzo", b.box("genzo", [1.0, 1.4, 0.4], [-1.6, 0.7, 6.4], b.mat("#5a4a3a")));
  b.register("gaku", b.box("gaku", [1.2, 0.8, 0.1], [1.9, 1.5, 8.2], b.mat("#8a6a3a")));
  b.sign("kn-s", ["スタジオ", "お写真は　一枚ごとに　一生の記念です"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a2014", fg: "#ffe0a0" });
  b.lamp("kn", [0, 2.5999999999999996, 3.0], "#ffe0a0", 0.09, 6, true);
  b.lamp("kn", [0, 2.5999999999999996, 7.0], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kn-hito", [0.0, 0, 8.6], { ...fig, cloth: "#050301", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kn-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
