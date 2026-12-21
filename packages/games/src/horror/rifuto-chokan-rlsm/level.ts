import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションの管理人室（x=-2.5〜2.5, z=0〜10）。防犯モニター bouhan、入居者名簿 nyukyo、エレベーターの表示 erevator、鍵棚 kagidana、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706c64");
  const wall = b.mat("#908c84");
  const ceil = b.mat("#58544c");
  b.room("rc", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#222018"), { locked: true, interactive: false });
  b.register("bouhan", b.box("bouhan", [1.4, 0.8, 0.1], [-2.45, 1.6, 4], b.mat("#102010")));
  b.register("nyukyo", b.box("nyukyo", [0.5, 0.04, 0.4], [0.6, 0.9, 3.5], b.mat("#e0d8c0")));
  b.register("erevator", b.box("erevator", [0.5, 0.3, 0.1], [2.45, 1.8, 6], b.mat("#c03020")));
  b.register("kagidana", b.box("kagidana", [1.4, 1.0, 0.2], [-2.3, 1.3, 8], b.mat("#504840")));
  b.sign("rc-s", ["管理人室", "御用の方は　ベルを"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#e8e0c8", fg: "#403828" });
  b.lamp("rc", [0, 2.4, 3], "#e0d8c0", 0.1, 5, true);
  b.lamp("rc", [0, 2.4, 7], "#d8d0b8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("juumin3", [1.8, 0, 8.6], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("juumin4", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
