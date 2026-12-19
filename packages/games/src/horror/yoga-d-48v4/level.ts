import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の小さなヨガスタジオ（x=-3〜3, z=0〜10）。大鏡 kagami, ヨガマット mat, アロマ aroma, 時計 tokei, 更衣室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09880");
  const wall = b.mat("#807860");
  const ceil = b.mat("#2c2820");
  b.room("yg", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [4.0, 1.8, 0.1], [0, 1.2, 9.8], b.mat("#a8b0b8")));
  b.register("mat", b.box("mat", [0.7, 0.05, 1.8], [-1.0, 0.03, 4.0], b.mat("#6a9a8a")));
  b.register("aroma", b.box("aroma", [0.3, 0.3, 0.3], [2.4, 0.9, 3.0], b.mat("#c0a080")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.1], [-2.8, 2.2, 5.0], b.mat("#e8e8e0")));
  b.sign("yg-s", ["スタジオ", "最後は　目を閉じて　深呼吸"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2c2820", fg: "#fff4d8" });
  b.lamp("yg", [0, 2.5999999999999996, 3.0], "#fff4d8", 0.09, 6, true);
  b.lamp("yg", [0, 2.5999999999999996, 7.0], "#fff4d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yg-hito", [0.0, 0, 8.6], { ...fig, cloth: "#060604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yg-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
