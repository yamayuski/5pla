import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の住宅の二階リビングと子ども部屋（x=-3〜3, z=0〜10）。ベビーモニター monita, 哺乳瓶 hoinbin, おもちゃ omocha, 子ども部屋の扉 kodomo, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8b8");
  const wall = b.mat("#e8d8c8");
  const ceil = b.mat("#b0a090");
  b.room("bb", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0808"), { locked: true, interactive: false });
  b.register("monita", b.box("monita", [0.4, 0.3, 0.1], [1.0, 0.9, 3], b.mat("#202020")));
  b.register("hoinbin", b.box("hoinbin", [0.08, 0.2, 0.08], [-2.3, 0.8, 5], b.mat("#f0f0f0")));
  b.register("omocha", b.box("omocha", [0.4, 0.3, 0.4], [2.2, 0.15, 7], b.mat("#d04040")));
  b.register("kodomo", b.box("kodomo", [0.9, 2.0, 0.08], [-1, 1.0, 9.9], b.mat("#e8e0d0")));
  b.sign("bb-s", ["依頼主宅", "おやすみ　中　（そっと）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a89888", fg: "#201810" });
  b.lamp("bb", [0, 2.3, 3.0], "#fff0e0", 0.09, 6, true);
  b.lamp("bb", [0, 2.3, 7.0], "#fff0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bb-hito", [1.8, 0, 6.0], { ...fig, cloth: "#160e0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bb-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
