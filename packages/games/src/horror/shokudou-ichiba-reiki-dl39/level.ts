import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市場の氷室の前室（x=-3〜3, z=0〜12）。氷の塊 koori, 秤 hakari2, 木箱 kibako, 氷室の戸 himuro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8c0d0");
  const wall = b.mat("#8aa0b0");
  const ceil = b.mat("#6a8898");
  b.room("hm", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("koori", b.box("koori", [1.2, 1.2, 1.2], [-2.0, 0.6, 4], b.mat("#b0d8f0")));
  b.register("hakari2", b.box("hakari2", [0.6, 0.9, 0.4], [2.4, 0.45, 5], b.mat("#8a8a8a")));
  b.register("kibako", b.box("kibako", [1.0, 0.5, 1.0], [-2.0, 0.25, 8], b.mat("#a08050")));
  b.register("himuro", b.box("himuro", [1.4, 2.4, 0.3], [1.5, 1.2, 10.7], b.mat("#c8d0d8")));
  b.sign("hm-s", ["氷室", "庫内　マイナス二十度"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a7a9a", fg: "#ffffff" });
  b.lamp("hm", [0, 3.1999999999999997, 3.5999999999999996], "#d0f0ff", 0.09, 6, true);
  b.lamp("hm", [0, 3.1999999999999997, 8.399999999999999], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ichiba", [1.4, 0, 9.4], { ...fig, cloth: "#c0d0d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ichiba2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
