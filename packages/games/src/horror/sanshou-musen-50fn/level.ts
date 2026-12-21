import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山小屋の食堂兼無線室（x=-2.5〜2.5, z=0〜10）。無線機 musen9、宿泊者名簿 meibo5、薪ストーブ stove5、雪の窓 yuki9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c3c2c");
  const wall = b.mat("#6c5844");
  const ceil = b.mat("#3c2c20");
  b.room("sg", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c140c"), { locked: true, interactive: false });
  b.register("musen9", b.box("musen9", [0.7, 0.5, 0.4], [-1.6, 1.0, 8.6], b.mat("#383830")));
  b.register("meibo5", b.box("meibo5", [0.5, 0.05, 0.4], [0, 0.9, 3.5], b.mat("#e0d4b8")));
  b.register("stove5", b.box("stove5", [0.7, 0.9, 0.7], [1.8, 0.45, 5.5], b.mat("#201814")));
  b.register("yuki9", b.box("yuki9", [1.6, 1.0, 0.05], [1.0, 1.5, 9.85], b.mat("#d0d8e0")));
  b.sign("sg-s", ["山小屋　定員12名", "本日の宿泊　12"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#604830", fg: "#f8e8d0" });
  b.lamp("sg", [0, 2.3, 3], "#f0c890", 0.1, 5, true);
  b.lamp("sg", [0, 2.3, 7], "#e8b878", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tozan", [-2.0, 0, 8.4], { ...fig, cloth: "#c0c8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tozan2", [0, 0, 9.2], { ...fig, cloth: "#e0e8f0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
