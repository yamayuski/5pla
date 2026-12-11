import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保育園のお昼寝室（x=-3〜3, z=0〜10）。小さな布団 futon2、連絡帳 renraku、おもちゃ箱 omocha、壁の時計 tokei3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0d0a0");
  const wall = b.mat("#f0e4b8");
  const ceil = b.mat("#c0b080");
  b.room("ho", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#403a20"), { locked: true, interactive: false });
  b.register("futon2", b.box("futon2", [2.4, 0.2, 1.6], [-1.6, 0.1, 5], b.mat("#e0a0b0")));
  b.register("renraku", b.box("renraku", [0.3, 0.03, 0.2], [2.4, 0.9, 3], b.mat("#f0e8d0")));
  b.register("omocha", b.box("omocha", [0.8, 0.5, 0.6], [2.2, 0.25, 7], b.mat("#e0c040")));
  b.register("tokei3", b.box("tokei3", [0.5, 0.5, 0.05], [0, 2.0, 9.9], b.mat("#d0c0a0")));
  b.sign("ho-s", ["お昼寝室", "しーっ　ねんね中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e090a0", fg: "#ffffff" });
  b.lamp("ho", [0, 2.4, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("ho", [0, 2.4, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo7", [1.6, 0, 8.6], { ...fig, cloth: "#e0c0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo8", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
