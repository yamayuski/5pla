import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市民体育館の柔道場（x=-3〜3, z=0〜12）。畳の一角 tatami, 面 kamiza, 帯掛け obi, ゴング鐘 kane, 更衣室 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b890");
  const wall = b.mat("#a09870");
  const ceil = b.mat("#2a2418");
  b.room("jd", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("tatami", b.box("tatami", [1.8, 0.1, 1.8], [-1.6, 0.05, 3.0], b.mat("#8a9a50")));
  b.register("kamiza", b.box("kamiza", [1.2, 1.0, 0.1], [0.0, 1.8, 11.4], b.mat("#6a4a2a")));
  b.register("obi", b.box("obi", [0.8, 1.0, 0.1], [2.8, 1.4, 5.0], b.mat("#d8d0b0")));
  b.register("kane", b.box("kane", [0.4, 0.5, 0.4], [-2.4, 0.25, 8.2], b.mat("#a08030")));
  b.sign("jd-s", ["道場", "礼に始まり　礼に終わる"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a2418", fg: "#f8f0c8" });
  b.lamp("jd", [0, 3.4, 3.5999999999999996], "#f8f0c8", 0.09, 6, true);
  b.lamp("jd", [0, 3.4, 8.399999999999999], "#f8f0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jd-hito", [0.0, 0, 9.8], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
