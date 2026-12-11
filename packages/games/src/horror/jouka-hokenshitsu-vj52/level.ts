import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の保健室（x=-3〜3, z=0〜10）。来室カード karte3、体重計 taijuu、白いカーテン curtain3、薬品棚 kusuri3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#b8c0b8");
  b.room("jh", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#506050"), { locked: true, interactive: false });
  b.register("karte3", b.box("karte3", [0.5, 0.05, 0.4], [0.5, 0.85, 3], b.mat("#f0e8d0")));
  b.register("taijuu", b.box("taijuu", [0.5, 0.1, 0.5], [-2.2, 0.05, 5], b.mat("#808888")));
  b.register("curtain3", b.box("curtain3", [2.0, 1.9, 0.05], [1.2, 1.1, 6.5], b.mat("#d0e0e8")));
  b.register("kusuri3", b.box("kusuri3", [1.0, 1.6, 0.4], [2.7, 0.8, 8.5], b.mat("#a0a8a0")));
  b.sign("jh-s", ["保健室", "ようすを　はなしてね"], [0.9, 0.5], [0, 2.2, 9.9], Math.PI, { bg: "#e8f0e8", fg: "#206040" });
  b.lamp("jh", [0, 2.6, 3], "#f0f4ee", 0.1, 6, true);
  b.lamp("jh", [0, 2.6, 7], "#e8f0e8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito", [-2.4, 0, 8.6], { ...fig, cloth: "#303838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito2", [0, 0, 9.2], { ...fig, cloth: "#101414", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
