import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンション自室のベランダ側（x=-2.5〜2.5, z=0〜9）。カーテンの窓 mado, 双眼鏡 sougan, テーブルランプ lamp2, カレンダー cal, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a090");
  const wall = b.mat("#b8b0a0");
  const ceil = b.mat("#686050");
  b.room("mm", [0, 0, 4.5], 5, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050505"), { locked: true, interactive: false });
  b.register("mado", b.box("mado", [2.2, 1.6, 0.1], [0, 1.4, 8.8], b.mat("#18202c")));
  b.register("sougan", b.box("sougan", [0.3, 0.15, 0.1], [1.5, 0.8, 7], b.mat("#202020")));
  b.register("lamp2", b.box("lamp2", [0.2, 0.5, 0.2], [-2.0, 0.25, 5], b.mat("#e0c880")));
  b.register("cal", b.box("cal", [0.4, 0.5, 0.02], [2.4, 1.5, 4], b.mat("#e8e0d0")));
  b.sign("mm-s", ["自室", "カーテン　（少し　開いています）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#686050", fg: "#f8f0d8" });
  b.lamp("mm", [0, 2.3, 2.6999999999999997], "#f0e8d0", 0.09, 6, true);
  b.lamp("mm", [0, 2.3, 6.3], "#f0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mm-hito", [0.0, 0, 7.4], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mm-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
