import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市庁舎の時計塔の機械室（x=-3〜3, z=0〜14）。ゼンマイ zenmai, 歯車 haguruma, 鐘 kane, 窓 mado2, 階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a3a");
  const wall = b.mat("#6a5a4a");
  const ceil = b.mat("#2a1a0a");
  b.room("nt", [0, 0, 7.0], 6, 14, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("zenmai", b.box("zenmai", [0.8, 1.2, 0.8], [-1.5, 0.6, 5], b.mat("#908070")));
  b.register("haguruma", b.box("haguruma", [2.0, 2.0, 0.3], [0, 2.2, 8], b.mat("#a08040")));
  b.register("kane", b.box("kane", [1.2, 1.6, 1.2], [0, 3.2, 11], b.mat("#c0a040")));
  b.register("mado2", b.box("mado2", [1.4, 1.6, 0.1], [2.9, 2.4, 6], b.mat("#304060")));
  b.sign("nt-s", ["機械室", "時刻合わせ　（針を　戻さないこと）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#604010", fg: "#fff0d0" });
  b.lamp("nt", [0, 5.8, 4.2], "#ffd080", 0.09, 6, true);
  b.lamp("nt", [0, 5.8, 9.799999999999999], "#ffd080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nt-hito", [0.0, 0, 12.6], { ...fig, cloth: "#080600", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nt-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
