import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪洞の内部と入口（x=-1.5〜1.5, z=0〜8の狭い雪洞）。バーナー burner, 寝袋 nebukuro, ザック zakku, ビバーク用の穴 ana, 入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0d0e0");
  const wall = b.mat("#d0e0f0");
  const ceil = b.mat("#e0e8f0");
  b.room("bv", [0, 0, 4.0], 3, 8, 2.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("burner", b.box("burner", [0.3, 0.3, 0.3], [0.7, 0.15, 2], b.mat("#c06020")));
  b.register("nebukuro", b.box("nebukuro", [0.7, 0.4, 1.8], [-0.5, 0.2, 4.5], b.mat("#305080")));
  b.register("zakku", b.box("zakku", [0.5, 0.7, 0.4], [0.9, 0.35, 5], b.mat("#a03020")));
  b.register("ana", b.box("ana", [0.6, 0.05, 0.6], [0.0, 0.03, 7], b.mat("#101820")));
  b.sign("bv-s", ["雪洞", "雪洞内　気温　マイナス二十度"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#8090a0", fg: "#f0f8ff" });
  b.lamp("bv", [0, 1.8, 2.4], "#d8f0ff", 0.09, 6, true);
  b.lamp("bv", [0, 1.8, 5.6], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bv-hito", [0.0, 0, 7.2], { ...fig, cloth: "#0a0c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bv-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
