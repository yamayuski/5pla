import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地のゴミ置き場と通路（x=-2〜2, z=0〜10）。分別掲示 keiji, 黒い袋 fukuro, ネット net, 自転車置き場 jitensha, 棟の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585a58");
  const wall = b.mat("#40423e");
  const ceil = b.mat("#161816");
  b.room("gm", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("keiji", b.box("keiji", [1.2, 0.9, 0.1], [-1.9, 1.4, 3.0], b.mat("#d0d0c0")));
  b.register("fukuro", b.box("fukuro", [0.8, 0.6, 0.6], [0.0, 0.3, 5.0], b.mat("#101010")));
  b.register("net", b.box("net", [1.4, 0.6, 0.1], [1.7, 0.3, 7.0], b.mat("#406040")));
  b.register("jitensha", b.box("jitensha", [1.0, 0.8, 0.3], [-1.5, 0.4, 8.5], b.mat("#505860")));
  b.sign("gm-s", ["ゴミ置き場", "燃えるゴミ　は　朝　八時まで　人も"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#161816", fg: "#e0f0d0" });
  b.lamp("gm", [0, 2.4, 3.0], "#e0f0d0", 0.09, 6, true);
  b.lamp("gm", [0, 2.4, 7.0], "#e0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gm-hito", [0.0, 0, 8.4], { ...fig, cloth: "#040504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gm-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
