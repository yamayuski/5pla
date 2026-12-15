import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 歯科技工所の作業室（x=-3〜3, z=0〜10）。石膏型の棚 sekko, 技工机 gikou, 研磨機 kenma, 咬合器 kougouki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d4c8");
  const wall = b.mat("#e4e0d4");
  const ceil = b.mat("#9a9686");
  b.room("sg", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050504"), { locked: true, interactive: false });
  b.register("sekko", b.box("sekko", [2.0, 1.6, 0.4], [-2.4, 0.8, 3], b.mat("#e0dcd0")));
  b.register("gikou", b.box("gikou", [1.4, 0.8, 0.8], [1.8, 0.4, 4.5], b.mat("#a89878")));
  b.register("kenma", b.box("kenma", [0.5, 0.4, 0.4], [-2.2, 0.9, 6.5], b.mat("#586068")));
  b.register("kougouki", b.box("kougouki", [0.3, 0.25, 0.2], [1.6, 0.9, 8], b.mat("#b0b4b8")));
  b.sign("sg-s", ["技工所", "本日納品　歯型番号　０００　（依頼者不明）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#707060", fg: "#fffff0" });
  b.lamp("sg", [0, 2.4, 3.0], "#f0f0e0", 0.09, 6, true);
  b.lamp("sg", [0, 2.4, 7.0], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
