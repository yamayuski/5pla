import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 停車中の電車の車内（x=-1.5〜1.5, z=0〜14）。網棚の荷物 amidana、吊り革 tsurikawa、車内モニター jouhou、運転室の窓 untenmado、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#787f88");
  const ceil = b.mat("#383e44");
  b.room("sd", [0, 0, 7.0], 3, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14181c"), { locked: true, interactive: false });
  b.register("amidana", b.box("amidana", [0.4, 0.4, 2.5], [-1.3, 1.8, 6], b.mat("#403028")));
  b.register("tsurikawa", b.box("tsurikawa", [0.05, 0.4, 0.05], [0, 1.9, 8], b.mat("#e0e0e0")));
  b.register("jouhou", b.box("jouhou", [0.8, 0.3, 0.1], [0, 2.1, 13.85], b.mat("#102010")));
  b.register("untenmado", b.box("untenmado", [0.8, 0.8, 0.05], [0.6, 1.5, 13.85], b.mat("#182028")));
  b.sign("sd-s", ["終点", "この電車は回送です"], [0.7, 0.35], [-0.6, 2.0, 13.9], Math.PI, { bg: "#202830", fg: "#e0f0ff" });
  b.lamp("sd", [0, 2.2, 3], "#e0f0ff", 0.1, 5, true);
  b.lamp("sd", [0, 2.2, 8], "#d0e4f4", 0.08, 5, true);
  b.lamp("sd", [0, 2.2, 12], "#c8dcec", 0.06, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jokyaku", [0.8, 0, 10.4], { ...fig, cloth: "#282c30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jokyaku2", [0, 0, 13.2], { ...fig, cloth: "#080a0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
