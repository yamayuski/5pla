import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 都心の納骨堂の参拝ブース（x=-2.5〜2.5, z=0〜11）。受付端末 tanmatsu, 参拝壇 dan, 線香立て senko, 遺影 ei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2a30");
  const wall = b.mat("#3a3a40");
  const ceil = b.mat("#18181c");
  b.room("ns", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040406"), { locked: true, interactive: false });
  b.register("tanmatsu", b.box("tanmatsu", [0.5, 1.2, 0.4], [-1.8, 0.6, 2.5], b.mat("#404858")));
  b.register("dan", b.box("dan", [1.6, 1.0, 0.8], [0, 0.5, 5.5], b.mat("#282028")));
  b.register("senko", b.box("senko", [0.2, 0.3, 0.2], [1.8, 0.9, 7], b.mat("#a09060")));
  b.register("ei", b.box("ei", [0.5, 0.7, 0.05], [-2.3, 1.5, 9], b.mat("#d8d0c0")));
  b.sign("ns-s", ["参拝ブース", "参拝可能時間　午後九時まで　（現在　午後十一時）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303038", fg: "#d0d8ff" });
  b.lamp("ns", [0, 2.4, 3.3], "#c8d0ff", 0.09, 6, true);
  b.lamp("ns", [0, 2.4, 7.699999999999999], "#c8d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ns-hito", [0.0, 0, 9.8], { ...fig, cloth: "#08080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ns-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
