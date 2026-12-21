import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町役場の防災無線の操作室（x=-3〜3, z=0〜11）。操作卓 sousa, マイク mic, 時計 tokei, 地図 chizu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58605c");
  const wall = b.mat("#68706c");
  const ceil = b.mat("#222826");
  b.room("bc", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("sousa", b.box("sousa", [1.4, 0.9, 0.7], [-1.5, 0.45, 3], b.mat("#707878")));
  b.register("mic", b.box("mic", [0.15, 0.35, 0.15], [-1.5, 1.05, 3], b.mat("#202020")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.1], [2.9, 2.0, 6], b.mat("#d0d0c8")));
  b.register("chizu", b.box("chizu", [0.9, 0.7, 0.05], [-2.9, 1.5, 8.5], b.mat("#c8d0b8")));
  b.sign("bc-s", ["操作室", "定時放送　十七時　夕焼け小焼け"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303c38", fg: "#e0fff0" });
  b.lamp("bc", [0, 2.4, 3.3], "#d0f0e0", 0.09, 6, true);
  b.lamp("bc", [0, 2.4, 7.699999999999999], "#d0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chime-hito", [1.6, 0, 8.8], { ...fig, cloth: "#101818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chime-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
