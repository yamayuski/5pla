import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 街外れのガラス工房（x=-3〜3, z=0〜12）。溶解炉 ro, 吹き竿 fuki, 徐冷炉 jorei, 作品棚 tana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a30");
  const wall = b.mat("#7a5a3c");
  const ceil = b.mat("#2a1a0c");
  b.room("ug", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080402"), { locked: true, interactive: false });
  b.register("ro", b.box("ro", [1.2, 1.4, 1.0], [-1.8, 0.7, 3.5], b.mat("#a04020")));
  b.register("fuki", b.box("fuki", [0.06, 0.06, 1.8], [2.6, 1.0, 5.5], b.mat("#808080")));
  b.register("jorei", b.box("jorei", [1.0, 1.0, 0.8], [-2.0, 0.5, 9], b.mat("#505860")));
  b.register("tana", b.box("tana", [0.4, 1.8, 1.4], [2.7, 0.9, 10.4], b.mat("#a09070")));
  b.sign("ug-s", ["工房", "本日の作品　二十点"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#40281c", fg: "#ffd8b0" });
  b.lamp("ug", [0, 3.1999999999999997, 3.5999999999999996], "#ff9048", 0.09, 6, true);
  b.lamp("ug", [0, 3.1999999999999997, 8.399999999999999], "#ff9048", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("garasu-hito", [1.7, 0, 9.8], { ...fig, cloth: "#18100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("garasu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
