import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貨物列車の車掌室（x=-1.5〜1.5, z=0〜9）。点検表 tenken7、無線機 kamusen、後方窓 koho9、信号灯 shingo6、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403c34");
  const wall = b.mat("#585248");
  const ceil = b.mat("#302c24");
  b.room("kh", [0, 0, 4.5], 3, 9, 2.3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14120c"), { locked: true, interactive: false });
  b.register("tenken7", b.box("tenken7", [0.5, 0.05, 0.4], [0.3, 0.9, 3], b.mat("#e0d8c0")));
  b.register("kamusen", b.box("kamusen", [0.35, 0.3, 0.25], [-1.35, 1.3, 5], b.mat("#303028")));
  b.register("koho9", b.box("koho9", [1.4, 1.0, 0.05], [0, 1.4, 8.85], b.mat("#181c20")));
  b.register("shingo6", b.cylinder("shingo6", 0.1, 0.3, [1.3, 1.8, 6.5], b.mat("#c02020")));
  b.sign("kh-s", ["編成　41両", "最後尾"], [0.6, 0.3], [0, 2.0, 8.9], Math.PI, { bg: "#403828", fg: "#f0e0b0" });
  b.lamp("kh", [0, 2.1, 3], "#e0c890", 0.1, 5, true);
  b.lamp("kh", [0, 2.1, 6.5], "#d8c088", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shashou", [-0.9, 0, 7.6], { ...fig, cloth: "#383428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shashou2", [0, 0, 8.2], { ...fig, cloth: "#0c0a06", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
