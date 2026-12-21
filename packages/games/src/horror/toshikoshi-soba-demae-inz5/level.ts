import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い一軒家の座敷（x=-3〜3, z=0〜11）。炬燵 kotatsu, どんぶり donburi, 紅白の画面 tv, 仏壇 butsudan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5848");
  const wall = b.mat("#7a6854");
  const ceil = b.mat("#281e14");
  b.room("ts", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("kotatsu", b.box("kotatsu", [1.4, 0.5, 1.4], [-1.6, 0.25, 3.5], b.mat("#805840")));
  b.register("donburi", b.box("donburi", [0.4, 0.15, 0.4], [-1.6, 0.55, 3.5], b.mat("#c0c0b8")));
  b.register("tv", b.box("tv", [0.8, 0.6, 0.4], [2.4, 0.3, 5.5], b.mat("#303030")));
  b.register("butsudan", b.box("butsudan", [0.8, 1.4, 0.5], [-2.5, 0.7, 8.5], b.mat("#302018")));
  b.sign("ts-s", ["座敷", "年越し　四名様　お待ちしてます"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403020", fg: "#fff0d8" });
  b.lamp("ts", [0, 2.4, 3.3], "#ffd8a0", 0.09, 6, true);
  b.lamp("ts", [0, 2.4, 7.699999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("soba-hito", [1.8, 0, 8.8], { ...fig, cloth: "#140c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("soba-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
