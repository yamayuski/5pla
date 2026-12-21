import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 植物園の大温室（x=-6〜6, z=0〜18）。大木 taiboku, 蔓棚 tsuru, 水やり栓 mizu, 温度計 ondo2, 出口扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a6a3a");
  const wall = b.mat("#4a7a4a");
  const ceil = b.mat("#1a3a1a");
  b.room("sb", [0, 0, 9.0], 12, 18, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("taiboku", b.box("taiboku", [1.2, 5.0, 1.2], [-3, 2.5, 6], b.mat("#4a3020")));
  b.register("tsuru", b.box("tsuru", [3.0, 2.0, 0.4], [2, 1.0, 10], b.mat("#2a5a2a")));
  b.register("mizu", b.box("mizu", [0.3, 0.6, 0.3], [4, 0.3, 4], b.mat("#608090")));
  b.register("ondo2", b.box("ondo2", [0.3, 0.6, 0.1], [-5.5, 1.6, 13], b.mat("#d0c090")));
  b.sign("sb-s", ["温室", "お客様へ　植物に　触れないでください"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#206020", fg: "#f0fff0" });
  b.lamp("sb", [0, 5.8, 5.3999999999999995], "#a0f0a0", 0.09, 6, true);
  b.lamp("sb", [0, 5.8, 12.6], "#a0f0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sb-hito", [0.0, 0, 16.4], { ...fig, cloth: "#040804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sb-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
