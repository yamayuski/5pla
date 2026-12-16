import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の神社の社務所（x=-3〜3, z=0〜10）。御朱印の机 tsukue, 筆 fude, 絵馬 ema, 神棚 kamidana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#3a2e1c");
  b.room("sy", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [1.6, 0.8, 0.8], [0, 0.4, 3], b.mat("#5a3a20")));
  b.register("fude", b.box("fude", [0.3, 0.05, 0.05], [0.6, 0.84, 3.2], b.mat("#202020")));
  b.register("ema", b.box("ema", [1.0, 0.6, 0.05], [-2.8, 1.6, 6], b.mat("#b08040")));
  b.register("kamidana", b.box("kamidana", [1.0, 0.5, 0.4], [2.5, 2.0, 8], b.mat("#706040")));
  b.sign("sy-s", ["社務所", "御朱印は　書き置きです　（初穂料　お気持ち）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#503e20", fg: "#fff0d0" });
  b.lamp("sy", [0, 2.4, 3.0], "#ffe0a0", 0.09, 6, true);
  b.lamp("sy", [0, 2.4, 7.0], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sy-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sy-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
