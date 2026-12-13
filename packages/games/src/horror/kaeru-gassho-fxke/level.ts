import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田んぼ脇の録音小屋（x=-3〜3, z=0〜11）。録音機 rokuon, ヘッドホン headphone, 観察日誌 nisshi, 長靴 nagagutsu3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#486048");
  const wall = b.mat("#5c7858");
  const ceil = b.mat("#202c20");
  b.room("kg2", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040804"), { locked: true, interactive: false });
  b.register("rokuon", b.box("rokuon", [0.6, 0.3, 0.4], [-2.2, 0.95, 3], b.mat("#303030")));
  b.register("headphone", b.box("headphone", [0.3, 0.3, 0.1], [2.5, 1.0, 5], b.mat("#202020")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [-2.5, 0.95, 7.5], b.mat("#d8d0b0")));
  b.register("nagagutsu3", b.box("nagagutsu3", [0.4, 0.5, 0.3], [2.5, 0.25, 9], b.mat("#406040")));
  b.sign("kg2-s", ["録音小屋", "蛙　録音　夜通し"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304830", fg: "#e0ffe0" });
  b.lamp("kg2", [0, 2.3, 3.3], "#a8f0a8", 0.09, 6, true);
  b.lamp("kg2", [0, 2.3, 7.699999999999999], "#a8f0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaeru-hito", [1.6, 0, 9.4], { ...fig, cloth: "#1c2c1c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaeru-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
