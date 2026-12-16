import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保育園の廊下とひよこ組（x=-3〜3, z=0〜12）。靴箱 kutsu, お昼寝布団 futon, 連絡帳 renraku, 積み木 tsumiki, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e8d8b8");
  const wall = b.mat("#f0e0c0");
  const ceil = b.mat("#a09070");
  b.room("ho", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040403"), { locked: true, interactive: false });
  b.register("kutsu", b.box("kutsu", [1.6, 0.8, 0.4], [-2.2, 0.4, 3], b.mat("#e0a060")));
  b.register("futon", b.box("futon", [1.0, 0.2, 1.8], [1.8, 0.1, 5.5], b.mat("#a0c0e0")));
  b.register("renraku", b.box("renraku", [0.4, 0.1, 0.3], [-2.0, 0.9, 8], b.mat("#f0f0a0")));
  b.register("tsumiki", b.box("tsumiki", [0.6, 0.5, 0.6], [2.0, 0.25, 10.5], b.mat("#e04040")));
  b.sign("ho-s", ["保育園", "お迎えは　名簿に　お名前を　ご記入ください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406080", fg: "#fff8e0" });
  b.lamp("ho", [0, 2.5999999999999996, 3.5999999999999996], "#fff0c8", 0.09, 6, true);
  b.lamp("ho", [0, 2.5999999999999996, 8.399999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ho-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ho-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
