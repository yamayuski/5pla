import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い下宿の共同洗濯場（x=-3〜3, z=0〜10）。洗濯機 senta、洗剤棚 senzai、物干し竿 sao2、掲示板 keiji、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a88");
  const wall = b.mat("#b8b8a4");
  const ceil = b.mat("#686858");
  b.room("sn", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1e1e16"), { locked: true, interactive: false });
  b.register("senta", b.box("senta", [0.9, 1.0, 0.8], [-2.3, 0.5, 3], b.mat("#d0d0c8")));
  b.register("senzai", b.box("senzai", [0.8, 1.4, 0.4], [2.4, 0.7, 4], b.mat("#907850")));
  b.register("sao2", b.box("sao2", [0.1, 0.1, 3.0], [1.5, 2.0, 6.5], b.mat("#a0a0a0")));
  b.register("keiji", b.box("keiji", [0.9, 0.7, 0.05], [-2.9, 1.5, 7.5], b.mat("#c0b090")));
  b.sign("sn-s", ["共同洗濯場", "使用後は　きれいに"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#506060", fg: "#ffffff" });
  b.lamp("sn", [0, 2.4, 3.0], "#fff0c8", 0.09, 6, true);
  b.lamp("sn", [0, 2.4, 7.0], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanrinin", [1.2, 0, 8.0], { ...fig, cloth: "#686050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanrinin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
