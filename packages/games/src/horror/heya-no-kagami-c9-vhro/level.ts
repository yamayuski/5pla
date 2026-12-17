import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山小屋の相部屋（x=-3〜3, z=0〜12）。寝袋 nebukuro, 登山靴 kutsu, ストーブ stove2, 山行記録 kiroku2, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#2a1a08");
  b.room("hk2", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("nebukuro", b.box("nebukuro", [0.8, 0.4, 2.0], [-2, 0.2, 6], b.mat("#406040")));
  b.register("kutsu", b.box("kutsu", [0.4, 0.2, 0.6], [1.5, 0.1, 3], b.mat("#503820")));
  b.register("stove2", b.box("stove2", [0.7, 0.9, 0.7], [2.3, 0.45, 8], b.mat("#505050")));
  b.register("kiroku2", b.box("kiroku2", [0.6, 0.1, 0.4], [-2.5, 0.9, 10], b.mat("#c0b090")));
  b.sign("hk2-s", ["山小屋", "就寝後の　出入りは　ご遠慮ください　（本日　満室）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#603820", fg: "#fff0d8" });
  b.lamp("hk2", [0, 2.5999999999999996, 3.5999999999999996], "#ffc880", 0.09, 6, true);
  b.lamp("hk2", [0, 2.5999999999999996, 8.399999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk2-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080600", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk2-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
