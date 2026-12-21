import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** アパートの一室の机まわり（x=-2.5〜2.5, z=0〜8）。机 desk, 充電器 juuden, 古い写真 shashin, 窓 mado, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a090");
  const wall = b.mat("#b0b0a0");
  const ceil = b.mat("#686860");
  b.room("gk", [0, 0, 4.0], 5, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050505"), { locked: true, interactive: false });
  b.register("desk", b.box("desk", [1.4, 0.75, 0.7], [0, 0.38, 2.5], b.mat("#7a5a38")));
  b.register("juuden", b.box("juuden", [0.1, 0.05, 0.1], [0.5, 0.78, 2.3], b.mat("#202020")));
  b.register("shashin", b.box("shashin", [0.3, 0.4, 0.05], [-2.4, 1.4, 5], b.mat("#e8e0c0")));
  b.register("mado", b.box("mado", [1.2, 1.2, 0.05], [0, 1.4, 7.9], b.mat("#18202c")));
  b.sign("gk-s", ["自室", "着信　三百件　（非通知）"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#585850", fg: "#f0f0d0" });
  b.lamp("gk", [0, 2.1999999999999997, 2.4], "#f0f0d0", 0.09, 6, true);
  b.lamp("gk", [0, 2.1999999999999997, 5.6], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gk-hito", [0.0, 0, 6.6], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gk-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
