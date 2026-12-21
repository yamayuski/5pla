import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 商店街の写真スタジオと待合（x=-2.5〜2.5, z=0〜10）。撮影台 satsuei, カメラ camera, 見本写真 mihon, ソファ sofa, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a090");
  const wall = b.mat("#907a68");
  const ceil = b.mat("#120e0a");
  b.room("kn", [0, 0, 5.0], 5, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("satsuei", b.box("satsuei", [2.0, 0.2, 1.4], [-0.6, 0.1, 2.6], b.mat("#7a5a8a")));
  b.register("camera", b.box("camera", [0.4, 1.4, 0.4], [1.6, 0.7, 4.2], b.mat("#303030")));
  b.register("mihon", b.box("mihon", [1.4, 1.0, 0.1], [-2.3, 1.5, 6.0], b.mat("#d0c0a0")));
  b.register("sofa", b.box("sofa", [1.6, 0.6, 0.7], [1.6, 0.3, 7.4], b.mat("#6a3a3a")));
  b.sign("kn-s", ["スタジオ", "記念写真　承ります　本日の予約　一名"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#120e0a", fg: "#fff0d8" });
  b.lamp("kn", [0, 2.8, 3.0], "#fff0d8", 0.09, 6, true);
  b.lamp("kn", [0, 2.8, 7.0], "#fff0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kn-hito", [0.0, 0, 8.4], { ...fig, cloth: "#030200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kn-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
