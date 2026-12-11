import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市役所の宿直室兼窓口（x=-3〜3, z=0〜11）。交付機 koufuki、番号札発券機 hakkenki、窓口の呼出モニター yobidashi、書庫の扉 shoko、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8c8878");
  const wall = b.mat("#b0ac9c");
  const ceil = b.mat("#787468");
  b.room("sy", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#302c24"), { locked: true, interactive: false });
  b.register("koufuki", b.box("koufuki", [0.7, 1.5, 0.5], [-2.5, 0.75, 4], b.mat("#587088")));
  b.register("hakkenki", b.box("hakkenki", [0.4, 1.0, 0.4], [2.5, 0.5, 4], b.mat("#c8c8c0")));
  b.register("yobidashi", b.box("yobidashi", [1.4, 0.4, 0.1], [0, 2.3, 7], b.mat("#d02010")));
  b.register("shoko", b.box("shoko", [1.6, 2.2, 0.1], [0, 1.1, 10.8], b.mat("#484438")));
  b.sign("sk2-s", ["市民課　窓口", "平日　8:30〜17:15"], [0.9, 0.5], [0, 2.3, 10.9], Math.PI, { bg: "#204878", fg: "#ffffff" });
  b.lamp("sy", [0, 2.5, 4], "#e8ecdc", 0.1, 6, true);
  b.lamp("sy", [0, 2.5, 8], "#e0e4d4", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("juumin", [-2.2, 0, 9], { ...fig, cloth: "#404038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("juumin2", [0, 0, 10.0], { ...fig, cloth: "#101008", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
