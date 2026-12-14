import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビジネスホテルのシングルルームと廊下（x=-3〜3, z=0〜10）。ベッド bed, 壁 kabe, テレビ tv, デスクの電話 denwa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8078");
  const wall = b.mat("#a09890");
  const ceil = b.mat("#686058");
  b.room("bh", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0808"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.4, 0.5, 2.0], [-1.8, 0.25, 7], b.mat("#d8d0c8")));
  b.register("kabe", b.box("kabe", [0.1, 2.4, 3.0], [2.95, 1.2, 5], b.mat("#c8c0b8")));
  b.register("tv", b.box("tv", [0.8, 0.5, 0.1], [0, 1.4, 0.2], b.mat("#101010")));
  b.register("denwa", b.box("denwa", [0.25, 0.1, 0.2], [2.4, 0.8, 3], b.mat("#e0e0e0")));
  b.sign("bh-s", ["客室", "402　シングル　喫煙不可"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#686058", fg: "#fff0d8" });
  b.lamp("bh", [0, 2.3, 3.0], "#fff4e0", 0.09, 6, true);
  b.lamp("bh", [0, 2.3, 7.0], "#fff4e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bh-hito", [2.2, 0, 8.4], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bh-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
