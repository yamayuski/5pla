import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町工場の溶接場（x=-3〜3, z=0〜12）。溶接機 yousetsuki, 作業台 sagyodai, 面 men, 検品棚 kenpindana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505458");
  const wall = b.mat("#686c70");
  const ceil = b.mat("#26282c");
  b.room("yk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("yousetsuki", b.box("yousetsuki", [0.8, 1.2, 0.6], [-2.4, 0.6, 3], b.mat("#c0a020")));
  b.register("sagyodai", b.box("sagyodai", [1.6, 0.9, 1.0], [1.6, 0.45, 5.5], b.mat("#606870")));
  b.register("men", b.box("men", [0.4, 0.4, 0.3], [-2.6, 1.0, 8], b.mat("#202020")));
  b.register("kenpindana", b.box("kenpindana", [0.5, 1.8, 1.6], [2.7, 0.9, 9], b.mat("#707880")));
  b.sign("yk-s", ["溶接場", "作業中　遮光面　着用"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304050", fg: "#e0f0ff" });
  b.lamp("yk", [0, 3.0, 3.5999999999999996], "#a0d0ff", 0.09, 6, true);
  b.lamp("yk", [0, 3.0, 8.399999999999999], "#a0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hibana-hito", [-1.5, 0, 9.6], { ...fig, cloth: "#0c1018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hibana-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
