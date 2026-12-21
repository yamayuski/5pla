import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古民家を改装した民泊のリビングと寝室（x=-2〜2, z=0〜10）。鍵箱 kagibako, 宿泊者ノート note, 座卓 zataku, 押入れ oshiire, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a880");
  const wall = b.mat("#8a7a58");
  const ceil = b.mat("#3a301e");
  b.room("mp", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("kagibako", b.box("kagibako", [0.3, 0.3, 0.15], [-1.9, 1.2, 1.2], b.mat("#505860")));
  b.register("note", b.box("note", [0.5, 0.1, 0.4], [1.3, 0.75, 3.2], b.mat("#e0d8c0")));
  b.register("zataku", b.box("zataku", [1.4, 0.4, 0.9], [-0.6, 0.2, 5.0], b.mat("#6a4a2a")));
  b.register("oshiire", b.box("oshiire", [1.4, 2.0, 0.5], [1.4, 1.0, 8.6], b.mat("#a09070")));
  b.sign("mp-s", ["リビング", "チェックアウトは　十時　鍵は　箱へ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#3a301e", fg: "#ffe8b0" });
  b.lamp("mp", [0, 2.4, 3.0], "#ffe8b0", 0.09, 6, true);
  b.lamp("mp", [0, 2.4, 7.0], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mp-hito", [0.0, 0, 8.4], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mp-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
