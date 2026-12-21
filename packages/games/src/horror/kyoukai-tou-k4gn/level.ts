import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃校の屋上（x=-3〜3, z=0〜10）。貯水タンク tank、ハッチ hatch、はしご hashigo2、給水弁 kyusui、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303a40");
  const wall = b.mat("#485660");
  const ceil = b.mat("#1c262c");
  b.room("ky", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c10"), { locked: true, interactive: false });
  b.register("tank", b.box("tank", [2.0, 2.0, 2.0], [-1.5, 1.0, 5], b.mat("#607078")));
  b.register("hatch", b.box("hatch", [0.6, 0.1, 0.6], [-1.5, 2.05, 5], b.mat("#303840")));
  b.register("hashigo2", b.box("hashigo2", [0.5, 2.2, 0.1], [0.2, 1.1, 3.8], b.mat("#808888")));
  b.register("kyusui", b.box("kyusui", [0.5, 0.5, 0.4], [2.5, 0.6, 7], b.mat("#2060a0")));
  b.sign("ky-s", ["屋上", "立入禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("ky", [0, 2.8, 3.0], "#a0c0d0", 0.09, 6, true);
  b.lamp("ky", [0, 2.8, 7.0], "#a0c0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito3", [1.6, 0, 8.4], { ...fig, cloth: "#304050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito4", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
