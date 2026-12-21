import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ダム管理棟の操作室（x=-3〜3, z=0〜10）。水位計 suii, 放流ゲートの操作盤 gate, 警報サイレン siren, 窓 mado8, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38403c");
  const wall = b.mat("#5c6864");
  const ceil = b.mat("#444c48");
  b.room("dm", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2020"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.9, 1.4, 0.1], [-2.9, 1.5, 4], b.mat("#c8d8d8")));
  b.register("gate", b.box("gate", [1.4, 0.9, 0.5], [0, 0.45, 5.5], b.mat("#485860")));
  b.register("siren", b.box("siren", [0.4, 0.3, 0.3], [2.7, 2.0, 7], b.mat("#c82020")));
  b.register("mado8", b.box("mado8", [0.05, 1.2, 2.4], [2.95, 1.6, 4], b.mat("#182830")));
  b.sign("dm-s", ["放流前に　警報", "下流　立入禁止"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#e0c020", fg: "#101010" });
  b.lamp("dm", [0, 2.5, 3], "#d0e0e8", 0.12, 6, true);
  b.lamp("dm", [0, 2.5, 7], "#c8d8e0", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mura", [2.3, 0, 8], { ...fig, cloth: "#202c30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("suibotsu", [0, 0, 9.2], { ...fig, cloth: "#101c20", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
