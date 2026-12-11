import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院地下の霊安室（x=-2.5〜2.5, z=0〜10）。安置台 anchi、名札ホルダー nafuda3、線香台 senkou、冷蔵扉 reizou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#68706c");
  const wall = b.mat("#889490");
  const ceil = b.mat("#505854");
  b.room("rh", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181c1a"), { locked: true, interactive: false });
  b.register("anchi", b.box("anchi", [1.8, 0.8, 0.8], [-1.4, 0.4, 5], b.mat("#d8dcdc")));
  b.register("nafuda3", b.box("nafuda3", [0.5, 0.4, 0.1], [2.3, 1.4, 3], b.mat("#e8e8e0")));
  b.register("senkou", b.box("senkou", [0.6, 0.8, 0.4], [2.0, 0.4, 7], b.mat("#706050")));
  b.register("reizou", b.box("reizou", [2.2, 1.8, 0.5], [0, 0.9, 9.7], b.mat("#a0a8a8")));
  b.sign("rh-s", ["霊安室", "ご遺族の面会　30分"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#406050", fg: "#ffffff" });
  b.lamp("rh", [0, 2.3, 3.0], "#d8ece8", 0.09, 6, true);
  b.lamp("rh", [0, 2.3, 7.0], "#d8ece8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sheet", [1.4, 0, 8.4], { ...fig, cloth: "#e8e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sheet2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
