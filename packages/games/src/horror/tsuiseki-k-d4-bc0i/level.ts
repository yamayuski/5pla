import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンション管理人室（x=-2〜2, z=0〜11）。モニター壁 monitor, 録画機 rokuga, 鍵箱 kagibako, 当直椅子 isu, 管理人室の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505458");
  const wall = b.mat("#606468");
  const ceil = b.mat("#202428");
  b.room("tk2", [0, 0, 5.5], 4, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010103"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [2.4, 1.0, 0.2], [0.0, 1.6, 2], b.mat("#101820")));
  b.register("rokuga", b.box("rokuga", [0.5, 0.3, 0.4], [-1.6, 0.9, 5], b.mat("#202020")));
  b.register("kagibako", b.box("kagibako", [0.5, 0.7, 0.2], [1.8, 1.4, 7], b.mat("#608060")));
  b.register("isu", b.box("isu", [0.5, 0.9, 0.5], [0.0, 0.45, 4], b.mat("#404040")));
  b.sign("tk2-s", ["管理人室", "映像を　長時間　見つめない"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#202428", fg: "#e0f0f8" });
  b.lamp("tk2", [0, 2.4, 3.3], "#d8e8f0", 0.09, 6, true);
  b.lamp("tk2", [0, 2.4, 7.699999999999999], "#d8e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk2-hito", [0.0, 0, 9.4], { ...fig, cloth: "#040506", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk2-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
