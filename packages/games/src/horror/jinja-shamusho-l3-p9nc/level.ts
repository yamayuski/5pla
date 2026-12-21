import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 社務所の中（x=-2.5〜2.5, z=0〜9）。絵馬の山 ema, お札の棚 ofuda, 帳場 chouba, 神棚 kamidana, 引き戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7050");
  const wall = b.mat("#9a8060");
  const ceil = b.mat("#503820");
  b.room("js", [0, 0, 4.5], 5, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("ema", b.box("ema", [1.0, 0.8, 0.5], [-1.6, 0.4, 2.5], b.mat("#a07040")));
  b.register("ofuda", b.box("ofuda", [0.8, 1.4, 0.3], [2.0, 0.7, 4.0], b.mat("#c0a060")));
  b.register("chouba", b.box("chouba", [1.2, 0.8, 0.7], [-1.0, 0.4, 6.0], b.mat("#604830")));
  b.register("kamidana", b.box("kamidana", [0.8, 0.5, 0.4], [0.0, 2.0, 8.5], b.mat("#d0b080")));
  b.sign("js-s", ["社務所", "授与所　本日の　受付は　終了"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#802020", fg: "#fff0d0" });
  b.lamp("js", [0, 2.5999999999999996, 2.6999999999999997], "#ffd0a0", 0.09, 6, true);
  b.lamp("js", [0, 2.5999999999999996, 6.3], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("js-hito", [0.0, 0, 7.0], { ...fig, cloth: "#0a0606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("js-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
