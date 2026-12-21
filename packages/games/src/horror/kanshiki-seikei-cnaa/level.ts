import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 遺留品倉庫（x=-3〜3, z=0〜13）。証拠棚 tana2、証拠袋 fukuro、鑑識写真 shashin2、保管台帳 daichou2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#40443c");
  const wall = b.mat("#788070");
  const ceil = b.mat("#505848");
  b.room("kn", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282c24"), { locked: true, interactive: false });
  b.register("tana2", b.box("tana2", [0.5, 2.0, 2.0], [-2.7, 1.0, 4], b.mat("#586050")));
  b.register("fukuro", b.box("fukuro", [0.5, 0.1, 0.4], [0, 1.0, 6.5], b.mat("#d8d8c8")));
  b.register("shashin2", b.box("shashin2", [0.8, 0.6, 0.04], [2.95, 1.5, 8], b.mat("#c8c0b0")));
  b.register("daichou2", b.box("daichou2", [0.7, 0.9, 0.6], [2.5, 0.45, 11], b.mat("#383c34")));
  b.sign("ks-s", ["証拠品保管庫", "持出厳禁"], [0.8, 0.4], [0, 2.4, 12.9], Math.PI, { bg: "#101810", fg: "#d0e8c0" });
  b.lamp("kn", [0, 2.6, 4], "#d8e8d0", 0.2, 7, true);
  b.lamp("kn", [0, 2.6, 10], "#d0e0c8", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shitai", [2.0, 0, 8.5], { ...fig, cloth: "#c8c8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanshiki", [0, 0, 12.2], { ...fig, cloth: "#e0e0d8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
