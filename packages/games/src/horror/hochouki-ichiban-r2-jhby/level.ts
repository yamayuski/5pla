import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションの一室（x=-3〜3, z=0〜10）。補聴器の箱 hakosa, 冷蔵庫 reizo, 壁 kabe, 天井の点検口 tenken, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a898");
  const wall = b.mat("#c0b8a8");
  const ceil = b.mat("#707068");
  b.room("hc", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("hakosa", b.box("hakosa", [0.2, 0.1, 0.15], [0.6, 0.8, 2], b.mat("#f0f0f0")));
  b.register("reizo", b.box("reizo", [0.7, 1.7, 0.7], [-2.5, 0.85, 4], b.mat("#d8d8d0")));
  b.register("kabe", b.box("kabe", [0.1, 2.0, 1.8], [2.9, 1.0, 6], b.mat("#c8c0b0")));
  b.register("tenken", b.box("tenken", [0.5, 0.05, 0.5], [0, 2.45, 8], b.mat("#a0a098")));
  b.sign("hc-s", ["居間", "補聴器　音量　（最大）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#706858", fg: "#f8f0e0" });
  b.lamp("hc", [0, 2.3, 3.0], "#f0f0e0", 0.09, 6, true);
  b.lamp("hc", [0, 2.3, 7.0], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hc-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hc-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
