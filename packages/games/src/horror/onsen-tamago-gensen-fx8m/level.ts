import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の源泉小屋（x=-3〜3, z=0〜10）。卵の籠 kago2、源泉の池 ike、湯気の窓 madoG、温度計 ondoG、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a58");
  const wall = b.mat("#7a8a76");
  const ceil = b.mat("#2e3a2c");
  b.room("og", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a100a"), { locked: true, interactive: false });
  b.register("kago2", b.box("kago2", [0.5, 0.4, 0.5], [-2.3, 0.2, 3], b.mat("#c0a060")));
  b.register("ike", b.box("ike", [2.0, 0.1, 2.0], [1.5, 0.05, 5.5], b.mat("#a0d8c0")));
  b.register("madoG", b.box("madoG", [0.1, 1.0, 1.0], [-2.95, 1.8, 7], b.mat("#c0d0d0")));
  b.register("ondoG", b.box("ondoG", [0.3, 0.5, 0.05], [2.9, 1.6, 8.5], b.mat("#e0d8b0")));
  b.sign("og-s", ["源泉", "立入禁止　高温注意"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c04020", fg: "#ffffff" });
  b.lamp("og", [0, 2.8, 3.0], "#f0f0c0", 0.09, 6, true);
  b.lamp("og", [0, 2.8, 7.0], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jiisan", [-0.6, 0, 7.8], { ...fig, cloth: "#706040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jiisan2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
