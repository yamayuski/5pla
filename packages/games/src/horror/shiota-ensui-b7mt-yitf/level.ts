import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海辺の塩田と釜屋（x=-3〜3, z=0〜12）。鹹水桶 kansui, 塩の山 shio, 竹の枝条架 edajou, 釜 kama, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#7a8088");
  const ceil = b.mat("#262a30");
  b.room("st", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060608"), { locked: true, interactive: false });
  b.register("kansui", b.box("kansui", [0.7, 0.7, 0.7], [-2.0, 0.35, 3.2], b.mat("#a0b0b8")));
  b.register("shio", b.box("shio", [1.2, 0.7, 1.0], [2.2, 0.35, 5.3], b.mat("#f0f0f0")));
  b.register("edajou", b.box("edajou", [0.2, 2.0, 0.2], [-2.5, 1.0, 8], b.mat("#807050")));
  b.register("kama", b.box("kama", [1.0, 0.7, 1.0], [2.0, 0.35, 10], b.mat("#303030")));
  b.sign("st-s", ["釜屋", "本日の塩　二百キロ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3034", fg: "#e8f4ff" });
  b.lamp("st", [0, 2.8, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("st", [0, 2.8, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shiota-hito", [-1.7, 0, 9.6], { ...fig, cloth: "#0c1014", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shiota-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
