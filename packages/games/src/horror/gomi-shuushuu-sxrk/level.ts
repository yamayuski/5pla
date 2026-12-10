import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションのゴミ集積所（x=-2.5〜2.5, z=0〜9）。燃えないゴミ bag、分別表 chart、鉄扉 gate2、掃除用具 mop、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505048");
  const wall = b.mat("#808078");
  const ceil = b.mat("#686860");
  b.room("gomi", [0, 0, 4.5], 5, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383838"), { locked: true, interactive: false });
  b.register("bag", b.box("bag", [0.9, 0.7, 0.7], [-1.8, 0.35, 3], b.mat("#202428")));
  b.register("chart", b.box("chart", [0.8, 0.6, 0.05], [2.45, 1.5, 4], b.mat("#e0e0d0")));
  b.register("gate2", b.box("gate2", [1.6, 2.0, 0.1], [0, 1.0, 8.4], b.mat("#586058")));
  b.register("mop", b.cylinder("mop", 0.05, 1.5, [1.9, 0.75, 6.5], b.mat("#907040")));
  b.sign("day", ["燃えるゴミ", "木曜　朝８時まで"], [0.8, 0.4], [-2.45, 1.8, 6], Math.PI / 2, { bg: "#101810", fg: "#a0ff90" });
  b.lamp("gomi", [0, 2.2, 3], "#e0ffe0", 0.2, 6, true);
  b.lamp("gomi", [0, 2.2, 6.5], "#d0f0d0", 0.16, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tenant", [1.9, 0, 7.4], { ...fig, cloth: "#403838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bagman", [0, 0, 8.0], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
