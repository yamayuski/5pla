import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の住宅街の一本道（x=-3〜3, z=0〜16）。街灯 gaitou, ゴミ置き場 gomi, 自販機 jihan, 駐車場の柵 saku, 自宅の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404048");
  const wall = b.mat("#505058");
  const ceil = b.mat("#18181c");
  b.room("bb", [0, 0, 8.0], 6, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("gaitou", b.box("gaitou", [0.2, 3.4, 0.2], [-2.5, 1.7, 4], b.mat("#505050")));
  b.register("gomi", b.box("gomi", [1.2, 0.9, 0.8], [2.2, 0.45, 7], b.mat("#3a5a3a")));
  b.register("jihan", b.box("jihan", [0.8, 1.8, 0.6], [-2.4, 0.9, 10], b.mat("#c0c8d0")));
  b.register("saku", b.box("saku", [2.0, 1.0, 0.1], [2.0, 0.5, 13], b.mat("#808888")));
  b.sign("bb-s", ["夜道", "防犯パトロール中　（不審者に　注意）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#404048", fg: "#f0f0c8" });
  b.lamp("bb", [0, 3.8, 4.8], "#e8e0b0", 0.09, 6, true);
  b.lamp("bb", [0, 3.8, 11.2], "#e8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bb-hito", [0.0, 0, 14.5], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bb-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
