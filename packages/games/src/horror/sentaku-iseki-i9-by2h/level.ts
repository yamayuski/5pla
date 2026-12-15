import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションのベランダと室内（x=-3〜3, z=0〜10）。物干し hoshi, 仕切り板 shikiri, 室外機 shitsugaiki, 掃き出し窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4e60");
  const wall = b.mat("#5a5e70");
  const ceil = b.mat("#2a2c38");
  b.room("sn", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("hoshi", b.box("hoshi", [2.2, 0.1, 0.1], [-0.5, 1.9, 2.5], b.mat("#a0a0a8")));
  b.register("shikiri", b.box("shikiri", [0.1, 2.0, 1.6], [2.6, 1.0, 5], b.mat("#d0c8b8")));
  b.register("shitsugaiki", b.box("shitsugaiki", [0.9, 0.8, 0.5], [-2.4, 0.4, 6], b.mat("#c0c0b8")));
  b.register("mado", b.box("mado", [1.6, 1.8, 0.08], [0, 1.0, 8.2], b.mat("#303848")));
  b.sign("sn-s", ["ベランダ", "避難ハッチ　上に物を置かないでください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#303450", fg: "#d0d8ff" });
  b.lamp("sn", [0, 2.4, 3.0], "#c0c8e8", 0.09, 6, true);
  b.lamp("sn", [0, 2.4, 7.0], "#c0c8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 8.6], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
