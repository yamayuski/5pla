import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** テレビ局の編集室（x=-2〜2, z=0〜10）。編集モニター monita, 素材テープの棚 tape, ミキサー mixer, 赤い警告灯 onair, 廊下への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3e46");
  const wall = b.mat("#2a2e36");
  const ceil = b.mat("#101216");
  b.room("hs2", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("monita", b.box("monita", [1.4, 0.8, 0.2], [-1.4, 1.2, 2.6], b.mat("#101820")));
  b.register("tape", b.box("tape", [1.0, 1.8, 0.4], [1.6, 0.9, 4.4], b.mat("#404850")));
  b.register("mixer", b.box("mixer", [0.9, 0.2, 0.5], [-1.4, 0.8, 6.2], b.mat("#202428")));
  b.register("onair", b.box("onair", [0.5, 0.2, 0.1], [0.0, 2.2, 9.6], b.mat("#c02020")));
  b.sign("hs2-s", ["編集室", "収録中　入室禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#101216", fg: "#a0c0ff" });
  b.lamp("hs2", [0, 2.4, 3.0], "#a0c0ff", 0.09, 6, true);
  b.lamp("hs2", [0, 2.4, 7.0], "#a0c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hs2-hito", [0.0, 0, 8.2], { ...fig, cloth: "#020203", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hs2-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
