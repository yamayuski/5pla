import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雨の公園の東屋と園路（x=-2〜2, z=0〜12）。ベンチ benchi, 傘立て kasa, 街灯の柱 gaitou, 水たまり mizu, 園路の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586058");
  const wall = b.mat("#404840");
  const ceil = b.mat("#202428");
  b.room("az", [0, 0, 6.0], 4, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020306"), { locked: true, interactive: false });
  b.register("benchi", b.box("benchi", [1.6, 0.5, 0.5], [0.0, 0.25, 3], b.mat("#6a5038")));
  b.register("kasa", b.box("kasa", [0.4, 0.9, 0.4], [-1.6, 0.45, 5.5], b.mat("#304060")));
  b.register("gaitou", b.box("gaitou", [0.2, 2.6, 0.2], [1.6, 1.3, 8], b.mat("#505050")));
  b.register("mizu", b.box("mizu", [1.0, 0.02, 1.0], [-0.8, 0.01, 9.5], b.mat("#203040")));
  b.sign("az-s", ["東屋", "雨天時　ご利用ください　（夜間照明なし）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#405040", fg: "#f0fff0" });
  b.lamp("az", [0, 3.0, 3.5999999999999996], "#c0d8ff", 0.09, 6, true);
  b.lamp("az", [0, 3.0, 8.399999999999999], "#c0d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("az-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0c0e14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("az-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
