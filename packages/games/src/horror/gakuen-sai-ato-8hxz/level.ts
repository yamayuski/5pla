import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** お化け屋敷の教室（x=-3〜3, z=0〜11）。順路の矢印 yajirushi、段ボールの壁 danbo2、血のりの小道具 chinori、暗幕 anmaku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38303a");
  const wall = b.mat("#504658");
  const ceil = b.mat("#282030");
  b.room("gs", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0810"), { locked: true, interactive: false });
  b.register("yajirushi", b.box("yajirushi", [0.8, 0.02, 0.3], [0, 0.02, 4], b.mat("#d02020")));
  b.register("danbo2", b.box("danbo2", [0.1, 2.0, 3.0], [-2.4, 1.0, 6], b.mat("#a08858")));
  b.register("chinori", b.box("chinori", [0.4, 0.3, 0.3], [2.3, 0.15, 5], b.mat("#800000")));
  b.register("anmaku", b.box("anmaku", [2.4, 2.4, 0.05], [1.0, 1.2, 10.8], b.mat("#080808")));
  b.sign("gs-s", ["3年B組　恐怖の館", "出口は　こちら"], [0.9, 0.5], [0, 2.2, 10.9], Math.PI, { bg: "#200808", fg: "#ff6060" });
  b.lamp("gs", [0, 2.6, 4], "#a89080", 0.08, 6, true);
  b.lamp("gs", [0, 2.6, 8], "#a08878", 0.06, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("obake", [2.3, 0, 8.6], { ...fig, cloth: "#ddd8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("obake2", [0, 0, 10.0], { ...fig, cloth: "#0c0808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
