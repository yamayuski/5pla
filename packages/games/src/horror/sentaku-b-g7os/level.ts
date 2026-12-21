import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 職場ビルの宿直室と洗濯室（x=-2〜2, z=0〜10）。洗濯機 sentaki, 干し竿 sao, 布団 futon, 鏡 kagami, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a498");
  const wall = b.mat("#808478");
  const ceil = b.mat("#1e201c");
  b.room("sn", [0, 0, 5.0], 4, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("sentaki", b.box("sentaki", [0.8, 1.0, 0.7], [-1.4, 0.5, 2.4], b.mat("#e0e4e4")));
  b.register("sao", b.box("sao", [0.1, 0.1, 2.8], [1.6, 2.0, 4.4], b.mat("#a0a0a0")));
  b.register("futon", b.box("futon", [1.6, 0.3, 0.9], [-1.0, 0.15, 6.2], b.mat("#7a8aa8")));
  b.register("kagami", b.box("kagami", [0.7, 1.0, 0.1], [1.9, 1.5, 8.0], b.mat("#a8b8c0")));
  b.sign("sn-s", ["宿直室", "洗濯は　夜間　禁止　騒音に　ご注意を"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#1e201c", fg: "#e8f0d8" });
  b.lamp("sn", [0, 2.3, 3.0], "#e8f0d8", 0.09, 6, true);
  b.lamp("sn", [0, 2.3, 7.0], "#e8f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 8.6], { ...fig, cloth: "#030403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
