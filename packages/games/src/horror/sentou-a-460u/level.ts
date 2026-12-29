import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い銭湯の脱衣所と浴室前（x=-2.5〜2.5, z=0〜10）。脱衣籠 kago, 体重計 taijuu, 牛乳の冷蔵庫 gyunyu, 番台の窓 bandai, 玄関の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#8a7a5a");
  const ceil = b.mat("#2a2218");
  b.room("sn", [0, 0, 5.0], 5, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [0.6, 0.3, 0.5], [-2.2, 0.9, 2.8], b.mat("#8a6a3a")));
  b.register("taijuu", b.box("taijuu", [0.5, 0.1, 0.5], [1.8, 0.05, 4.2], b.mat("#d0d0c0")));
  b.register("gyunyu", b.box("gyunyu", [0.8, 1.4, 0.5], [-2.1, 0.7, 6.4], b.mat("#c8d8d8")));
  b.register("bandai", b.box("bandai", [1.0, 0.9, 0.1], [2.4, 1.6, 8.0], b.mat("#6a4a2a")));
  b.sign("sn-s", ["脱衣所", "貴重品は　お預けください　籠は　お一人様　一つ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a2218", fg: "#ffe8b0" });
  b.lamp("sn", [0, 2.5999999999999996, 3.0], "#ffe8b0", 0.09, 6, true);
  b.lamp("sn", [0, 2.5999999999999996, 7.0], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 8.8], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
