import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農協の米蔵（x=-3〜3, z=0〜12）。米袋の山 kome1、検量機 hakari、帳簿 chobo2、籾摺り機 momi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#a89870");
  const ceil = b.mat("#5a4c34");
  b.room("km", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201a10"), { locked: true, interactive: false });
  b.register("kome1", b.box("kome1", [1.6, 1.4, 1.2], [-2.0, 0.7, 3.5], b.mat("#c8b890")));
  b.register("hakari", b.box("hakari", [0.6, 0.9, 0.6], [2.3, 0.45, 4], b.mat("#606868")));
  b.register("chobo2", b.box("chobo2", [0.4, 0.05, 0.3], [2.4, 0.95, 6.5], b.mat("#e0d8b8")));
  b.register("momi", b.box("momi", [1.2, 1.6, 1.0], [-2.1, 0.8, 8], b.mat("#487048")));
  b.sign("km-s", ["米蔵", "棚卸し中　三百二十袋"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a6a30", fg: "#fff0c0" });
  b.lamp("km", [0, 3.1999999999999997, 3.5999999999999996], "#f0e0a8", 0.09, 6, true);
  b.lamp("km", [0, 3.1999999999999997, 8.399999999999999], "#f0e0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hyakusho", [1.6, 0, 9.6], { ...fig, cloth: "#706040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hyakusho2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
