import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高校の柔道場（x=-3.5〜3.5, z=0〜12）。畳 tatami, 帯のかけ札 obi, 神棚 kamidana, 更衣室の扉 kosshitsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7058");
  const wall = b.mat("#8a8068");
  const ceil = b.mat("#3c3828");
  b.room("jd", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040403"), { locked: true, interactive: false });
  b.register("tatami", b.box("tatami", [2.4, 0.15, 2.4], [0, 0.08, 5], b.mat("#a8a070")));
  b.register("obi", b.box("obi", [1.2, 1.0, 0.1], [-3.3, 1.4, 3], b.mat("#e0d8c0")));
  b.register("kamidana", b.box("kamidana", [1.0, 0.5, 0.4], [0, 2.4, 0.4], b.mat("#706040")));
  b.register("kosshitsu", b.box("kosshitsu", [1.0, 2.0, 0.1], [3.3, 1.0, 9], b.mat("#605840")));
  b.sign("jd-s", ["柔道場", "礼に　始まり　礼に　終わる　（無人時の　稽古　禁止）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#484028", fg: "#fff4d4" });
  b.lamp("jd", [0, 2.8, 3.5999999999999996], "#fff0c8", 0.09, 6, true);
  b.lamp("jd", [0, 2.8, 8.399999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jd-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
