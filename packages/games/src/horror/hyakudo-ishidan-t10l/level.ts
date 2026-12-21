import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の神社の石段と社務所（x=-3〜3, z=0〜12）。数取りの小石 koishi, 百度石 hyakudo, 賽銭箱 saisen, 絵馬 ema, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a50");
  const wall = b.mat("#5a5a62");
  const ceil = b.mat("#16161c");
  b.room("hd", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040408"), { locked: true, interactive: false });
  b.register("koishi", b.box("koishi", [0.3, 0.1, 0.3], [-2.2, 0.9, 3], b.mat("#a0a0a0")));
  b.register("hyakudo", b.box("hyakudo", [0.5, 1.2, 0.4], [2.2, 0.6, 5], b.mat("#808078")));
  b.register("saisen", b.box("saisen", [0.9, 0.7, 0.5], [-2.0, 0.35, 8], b.mat("#705030")));
  b.register("ema", b.box("ema", [0.6, 0.5, 0.05], [2.9, 1.6, 9.8], b.mat("#c0a060")));
  b.sign("hd-s", ["社務所", "百度参り　〇九九回目"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#242430", fg: "#d8e0ff" });
  b.lamp("hd", [0, 2.8, 3.5999999999999996], "#b0c0e8", 0.09, 6, true);
  b.lamp("hd", [0, 2.8, 8.399999999999999], "#b0c0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hyakudo-hito", [-1.7, 0, 9.6], { ...fig, cloth: "#0c0c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hyakudo-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
