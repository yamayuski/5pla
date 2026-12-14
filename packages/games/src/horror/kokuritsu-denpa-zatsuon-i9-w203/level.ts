import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** アマチュア無線の部屋（x=-2.5〜2.5, z=0〜9）。無線機 radio, アンテナの配線 line, 交信ノート logbook, 窓 mado, 部屋の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#686858");
  const wall = b.mat("#787868");
  const ceil = b.mat("#3a3a30");
  b.room("kd", [0, 0, 4.5], 5, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050504"), { locked: true, interactive: false });
  b.register("radio", b.box("radio", [1.0, 0.4, 0.5], [0, 0.95, 2], b.mat("#303838")));
  b.register("line", b.box("line", [0.05, 0.05, 1.5], [-2.0, 2.0, 5], b.mat("#202020")));
  b.register("logbook", b.box("logbook", [0.3, 0.03, 0.22], [1.2, 0.78, 2.2], b.mat("#d8d0b0")));
  b.register("mado", b.box("mado", [1.2, 1.2, 0.05], [0, 1.4, 8.9], b.mat("#18202c")));
  b.sign("kd-s", ["無線室", "送信中　（ON AIR）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#303830", fg: "#a0ffb0" });
  b.lamp("kd", [0, 2.3, 2.6999999999999997], "#d0f0c0", 0.09, 6, true);
  b.lamp("kd", [0, 2.3, 6.3], "#d0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kd-hito", [0.0, 0, 7.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kd-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
