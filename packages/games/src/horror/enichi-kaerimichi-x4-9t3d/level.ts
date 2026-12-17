import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の参道（x=-2.5〜2.5, z=0〜16）。提灯 chouchin, 屋台の跡 yatai, 狛犬 komainu, 鳥居 torii, 出口の石段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5448");
  const wall = b.mat("#4a4438");
  const ceil = b.mat("#0e0c10");
  b.room("en", [0, 0, 8.0], 5, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("chouchin", b.box("chouchin", [0.4, 0.5, 0.4], [-2.0, 2.5, 4], b.mat("#e03018")));
  b.register("yatai", b.box("yatai", [1.4, 1.2, 0.8], [1.8, 0.6, 6], b.mat("#a07040")));
  b.register("komainu", b.box("komainu", [0.6, 1.0, 0.6], [-2.0, 0.5, 9], b.mat("#808078")));
  b.register("torii", b.box("torii", [0.4, 3.0, 0.4], [2.0, 1.5, 12], b.mat("#c03020")));
  b.sign("en-s", ["参道", "夏祭り　本日　終了　　お気をつけて　お帰り下さい"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#802010", fg: "#fff0d0" });
  b.lamp("en", [0, 3.8, 4.8], "#ff9040", 0.09, 6, true);
  b.lamp("en", [0, 3.8, 11.2], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("en-hito", [0.0, 0, 14.6], { ...fig, cloth: "#08040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("en-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
