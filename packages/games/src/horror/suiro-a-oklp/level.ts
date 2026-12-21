import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田んぼ脇の水門小屋と畦道（x=-2〜2, z=0〜10）。水門ハンドル handle, 用水路の柵 saku, 農具箱 gubako, 水位標 suii, 畦の木戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a40");
  const wall = b.mat("#2a3a28");
  const ceil = b.mat("#060a08");
  b.room("sr", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("handle", b.box("handle", [0.6, 0.6, 0.3], [-1.2, 0.9, 2.2], b.mat("#703020")));
  b.register("saku", b.box("saku", [3.0, 0.8, 0.1], [0.0, 0.4, 4.2], b.mat("#505850")));
  b.register("gubako", b.box("gubako", [1.0, 0.6, 0.6], [1.6, 0.3, 6.2], b.mat("#6a5a3a")));
  b.register("suii", b.box("suii", [0.2, 1.6, 0.1], [-1.8, 1.0, 8.0], b.mat("#e0e0d0")));
  b.sign("sr-s", ["水門", "水位注意　夜間立入禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#060a08", fg: "#c0e0b0" });
  b.lamp("sr", [0, 2.4, 3.0], "#c0e0b0", 0.09, 6, true);
  b.lamp("sr", [0, 2.4, 7.0], "#c0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 8.6], { ...fig, cloth: "#020402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
