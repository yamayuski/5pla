import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 回転寿司の店内（x=-3〜3, z=0〜11）。レーン lane, 皿 sara, 勘定機 kanjou, 湯のみ yunomi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a68");
  const wall = b.mat("#9a8a76");
  const ceil = b.mat("#382e24");
  b.room("kz", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("lane", b.box("lane", [0.6, 0.15, 6.0], [-0.8, 0.8, 5.5], b.mat("#c8c0b0")));
  b.register("sara", b.box("sara", [0.3, 0.05, 0.3], [0.0, 0.9, 5.5], b.mat("#d84040")));
  b.register("kanjou", b.box("kanjou", [0.5, 0.4, 0.4], [2.4, 0.9, 3], b.mat("#404848")));
  b.register("yunomi", b.box("yunomi", [0.2, 0.2, 0.2], [-2.4, 0.9, 9], b.mat("#c0b090")));
  b.sign("kz-s", ["店内", "本日の皿　三百二十枚"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#6a1c1c", fg: "#fff0e0" });
  b.lamp("kz", [0, 2.5999999999999996, 3.3], "#fff4d8", 0.09, 6, true);
  b.lamp("kz", [0, 2.5999999999999996, 7.699999999999999], "#fff4d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sushi-hito", [1.6, 0, 8.4], { ...fig, cloth: "#18100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sushi-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
