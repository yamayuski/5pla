import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ガラス工房の作業場（x=-3〜3, z=0〜11）。溶解炉 ro, 吹き竿 sao, 徐冷棚 jorei, 作品棚 sakuhin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707878");
  const wall = b.mat("#808888");
  const ceil = b.mat("#303434");
  b.room("gy", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("ro", b.box("ro", [1.6, 1.6, 1.4], [-2.0, 0.8, 3], b.mat("#605050")));
  b.register("sao", b.box("sao", [0.1, 0.1, 1.8], [2.4, 1.0, 5], b.mat("#a0a0a0")));
  b.register("jorei", b.box("jorei", [1.0, 1.2, 0.8], [-2.3, 0.6, 7.5], b.mat("#708090")));
  b.register("sakuhin", b.box("sakuhin", [0.5, 1.8, 1.4], [2.5, 0.9, 9.5], b.mat("#90b0c0")));
  b.sign("gy-s", ["作業場", "炉の火は　朝まで　落とさない"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403030", fg: "#ffd8a0" });
  b.lamp("gy", [0, 3.0, 3.3], "#ffc880", 0.09, 6, true);
  b.lamp("gy", [0, 3.0, 7.699999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gy-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gy-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
