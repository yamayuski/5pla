import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中古車展示場のショールーム（x=-4〜4, z=0〜12）。展示車 car1、値札 tag、事務所の窓 desk、鍵箱 keybox、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484848");
  const wall = b.mat("#c0c0c0");
  const ceil = b.mat("#d8d8d8");
  b.room("sh", [0, 0, 6.0], 8, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303840"), { locked: true, interactive: false });
  b.register("car1", b.box("car1", [1.8, 1.2, 4.0], [-2.5, 0.6, 5], b.mat("#2a3a58")));
  b.register("tag", b.box("tag", [0.5, 0.3, 0.05], [-2.5, 1.5, 3], b.mat("#e8e090")));
  b.register("desk", b.box("desk", [1.4, 0.8, 0.7], [3, 0.4, 8], b.mat("#6a5a48")));
  b.register("keybox", b.box("keybox", [0.5, 0.6, 0.2], [3.9, 1.4, 10], b.mat("#404848")));
  b.sign("plate", ["品川　５００　あ", "１２‐２４"], [0.8, 0.4], [0, 2.2, 11.9], Math.PI, { bg: "#e8e8d0", fg: "#103010" });
  b.lamp("sh", [0, 2.8, 3.5], "#f8f8ff", 0.3, 9, true);
  b.lamp("sh", [0, 2.8, 8.5], "#f0f0f8", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("driver", [-2.5, 0, 7.6], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pedestrian", [0, 0, 11.4], { ...fig, cloth: "#282830", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
