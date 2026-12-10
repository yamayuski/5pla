import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 体育倉庫（x=-3〜3, z=0〜10）。跳び箱 tobibako, マット mat, 備品表 bihin, ボールかご kago, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585040");
  const wall = b.mat("#807860");
  const ceil = b.mat("#6a6250");
  b.room("ts", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#302a20"), { locked: true, interactive: false });
  b.register("tobibako", b.box("tobibako", [1.0, 1.0, 1.0], [-2.2, 0.5, 4], b.mat("#a07848")));
  b.register("mat", b.box("mat", [1.6, 0.4, 2.4], [2.0, 0.2, 6], b.mat("#2850a0")));
  b.register("bihin", b.box("bihin", [0.7, 0.5, 0.05], [0, 1.5, 3.2], b.mat("#e8e8e0")));
  b.register("kago", b.cylinder("kago", 0.5, 0.8, [-2.4, 0.4, 7.5], b.mat("#c8c8c0")));
  b.sign("ts-s", ["使ったら　元の位置へ", "鍵は　顧問へ"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#e8e0c0", fg: "#a02020" });
  b.lamp("ts", [0, 2.5, 3], "#e8e0c8", 0.1, 6, true);
  b.lamp("ts", [0, 2.5, 7], "#e0d8c0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bukatsu", [1.8, 0, 8.2], { ...fig, cloth: "#403830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mattoman", [0, 0, 9.2], { ...fig, cloth: "#101008", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
