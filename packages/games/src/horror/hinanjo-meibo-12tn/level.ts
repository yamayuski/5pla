import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 避難所の体育館（x=-6〜6, z=0〜16）。受付の机 desk（register、入口脇）、名簿 ledger（register）、
 * 毛布の列 blanket-1〜5（床）、ステージ stage、出口 exit-door。人影 sleeper は毛布の列、head は奥のステージ前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b89860");
  const wall = b.mat("#d8d4c4");
  const ceil = b.mat("#8a8a84");
  b.room("gym", [0, 0, 8], 12, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 4.0, [0, 1.2, 2.1], wall);
  b.door("exit-door", [-0.6, 0, 0], 1.2, 2.1, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  b.register("desk", b.box("desk", [2.0, 0.8, 0.8], [3, 0.4, 2.5], b.mat("#8a6a4a")));
  b.register("ledger", b.box("ledger", [0.5, 0.05, 0.35], [3, 0.83, 2.5], b.mat("#f4f0e0"), { collide: false }));
  for (let i = 0; i < 5; i++) {
    b.box("blanket-" + (i + 1), [0.9, 0.15, 1.9], [-4.5 + i * 2, 0.08, 7 + (i % 2) * 2], b.mat(i % 2 === 0 ? "#c8402a" : "#4a6a9a"), { collide: false });
  }
  b.box("stage", [8, 0.8, 2.5], [0, 0.4, 14.7], b.mat("#6a4a2a"));
  b.sign("shelter", ["避難所", "受付はこちら　（現在　四十二名）"], [1.6, 0.6], [3, 1.6, 2.1], Math.PI, { bg: "#2a6a2a", fg: "#fff" });
  b.sign("rule", ["午後十時　消灯", "名簿に記入のない方は入室不可"], [1.6, 0.6], [-5.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("gym", [-3, 3.8, 5], "#f0f4e8", 0.5, 12, true);
  b.lamp("gym", [3, 3.8, 11], "#f0f4e8", 0.5, 12, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sleeper", [-0.5, 0, 7.4], { ...fig, cloth: "#8a8a7a" }, false).rotation.y = Math.PI / 2;
  b.figure("head", [0, 0, 14.0], { ...fig, cloth: "#202020", longHair: true, height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
