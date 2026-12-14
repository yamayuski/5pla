import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の学習室（x=-3〜3, z=0〜10）。黒板 kokuban, 窓 mado, 教卓 kyotaku, 椅子の輪 isuwa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a898");
  const wall = b.mat("#b8b8a8");
  const ceil = b.mat("#605848");
  b.room("sw", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("kokuban", b.box("kokuban", [2.0, 1.0, 0.1], [0, 1.6, 0.2], b.mat("#203828")));
  b.register("mado", b.box("mado", [1.6, 1.2, 0.1], [2.95, 1.5, 5], b.mat("#101820")));
  b.register("kyotaku", b.box("kyotaku", [1.0, 0.8, 0.6], [-1.8, 0.4, 3.0], b.mat("#806040")));
  b.register("isuwa", b.box("isuwa", [1.4, 0.5, 1.4], [0, 0.25, 7], b.mat("#506070")));
  b.sign("sw-s", ["学習室", "手話は　目で話す　ことば"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#406040", fg: "#f0ffe0" });
  b.lamp("sw", [0, 2.5999999999999996, 3.0], "#f0f0d8", 0.09, 6, true);
  b.lamp("sw", [0, 2.5999999999999996, 7.0], "#f0f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sw-hito", [0.0, 0, 9.0], { ...fig, cloth: "#0a0a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sw-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
