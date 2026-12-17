import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 火山の観測壕（x=-2〜2, z=0〜10）。振動計 shindou, 観測机 tsukue, ヘルメット棚 helmet, ガスマスク gasu, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6460");
  const wall = b.mat("#4a4440");
  const ceil = b.mat("#585450");
  b.room("kv", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("shindou", b.box("shindou", [0.8, 1.0, 0.5], [-1.4, 0.5, 3], b.mat("#505850")));
  b.register("tsukue", b.box("tsukue", [1.2, 0.8, 0.6], [1.3, 0.4, 5], b.mat("#6a5a40")));
  b.register("helmet", b.box("helmet", [0.8, 0.2, 0.3], [-1.7, 1.6, 7], b.mat("#d0a020")));
  b.register("gasu", b.box("gasu", [0.3, 0.3, 0.2], [1.5, 0.9, 8.5], b.mat("#303830")));
  b.sign("kv-s", ["観測壕", "火山性　ガス　注意　　マスク着用"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c0a020", fg: "#201800" });
  b.lamp("kv", [0, 2.1999999999999997, 3.0], "#ffa060", 0.09, 6, true);
  b.lamp("kv", [0, 2.1999999999999997, 7.0], "#ffa060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kv-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kv-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
