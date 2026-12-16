import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 昇降口（x=-3.5〜3.5, z=0〜10）。下駄箱の列 getabako, 傘立て kasa, 掲示板 keiji, 上履き uwabaki, 昇降口の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a890");
  const wall = b.mat("#b0b8a0");
  const ceil = b.mat("#585848");
  b.room("sg", [0, 0, 5.0], 7, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("getabako", b.box("getabako", [2.4, 1.6, 0.5], [-2.0, 0.8, 3.0], b.mat("#808878")));
  b.register("kasa", b.box("kasa", [0.6, 0.9, 0.4], [3.0, 0.45, 4.5], b.mat("#305080")));
  b.register("keiji", b.box("keiji", [1.4, 0.9, 0.05], [0.0, 1.8, 0.2], b.mat("#d0c8a0")));
  b.register("uwabaki", b.box("uwabaki", [0.4, 0.1, 0.8], [-1.0, 0.05, 7.0], b.mat("#e0e0e0")));
  b.sign("sg-s", ["昇降口", "最終下校　十七時　（居残り禁止）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#305040", fg: "#f0fff0" });
  b.lamp("sg", [0, 2.8, 3.0], "#f0f0d8", 0.09, 6, true);
  b.lamp("sg", [0, 2.8, 7.0], "#f0f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 8.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
