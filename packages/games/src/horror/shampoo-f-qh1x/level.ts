import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後の美容室（x=-3〜3, z=0〜11）。シャンプー台 shampoodai, 鏡 kagami, ワゴン wagon, 雑誌棚 zasshi, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d0c8");
  const wall = b.mat("#e8e4dc");
  const ceil = b.mat("#1a1618");
  b.room("sf", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("shampoodai", b.box("shampoodai", [1.0, 1.0, 1.4], [-1.6, 0.5, 3.0], b.mat("#3a3a40")));
  b.register("kagami", b.box("kagami", [2.0, 1.4, 0.1], [1.8, 1.4, 5.0], b.mat("#a8b8c0")));
  b.register("wagon", b.box("wagon", [0.6, 0.9, 0.5], [-2.0, 0.45, 7.0], b.mat("#c8a8b0")));
  b.register("zasshi", b.box("zasshi", [1.2, 1.2, 0.3], [2.2, 0.6, 9.0], b.mat("#7a6a58")));
  b.sign("sf-s", ["美容室", "シャンプー中は　目を閉じて　お待ちください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#1a1618", fg: "#fff0e8" });
  b.lamp("sf", [0, 2.5999999999999996, 3.3], "#fff0e8", 0.09, 6, true);
  b.lamp("sf", [0, 2.5999999999999996, 7.699999999999999], "#fff0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sf-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050405", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sf-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
