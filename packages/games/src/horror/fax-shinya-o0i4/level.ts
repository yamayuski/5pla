import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 事務所（x=-5〜5, z=0〜14）。ファックス fax（register）、受信トレイ tray（register）、コピー機 copier（register）、
 * 隣の部署の仕切り、出口 exit-door。人影 sender は隣の部署の暗がり、worker は窓際の席。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a90");
  const wall = b.mat("#d8dce4");
  const ceil = b.mat("#e8ecf4");
  b.room("jimusho", [0, 0, 7.0], 10, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.register("fax", b.box("fax", [0.6, 0.3, 0.5], [3.5, 0.95, 3], b.mat("#e8e8e0")));
  b.box("fax-desk", [1.0, 0.8, 0.7], [3.5, 0.4, 3], b.mat("#8a8a90"));
  b.register("tray", b.box("tray", [0.5, 0.05, 0.4], [3.5, 1.15, 2.6], b.mat("#c8c8c0")));
  b.register("copier", b.box("copier", [1.0, 1.1, 0.7], [-4.0, 0.55, 3], b.mat("#c8ccd4")));
  for (let i = 0; i < 4; i++) {
    b.box("desk-" + i, [1.6, 0.74, 0.8], [i % 2 === 0 ? -1.6 : 1.6, 0.37, 6 + Math.floor(i / 2) * 3], b.mat("#b8b8c0"));
  }
  b.box("partition", [0.1, 2.0, 5], [0, 1.0, 11.5], b.mat("#8a8a90"));
  b.sign("fax-label", ["受信中", "発信元　不明"], [0.5, 0.3], [3.5, 1.3, 2.62], Math.PI, { bg: "#101010", fg: "#58e0a8", glow: 0.6 });
  b.sign("rule", ["最終退出者は 施錠"], [1.4, 0.3], [-4.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("jimusho", [-2, 2.7, 5], "#f0f4ff", 0.35, 9, true);
  b.lamp("jimusho", [2, 2.7, 10], "#f0f4ff", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sender", [-2.5, 0, 12.5], { ...fig, cloth: "#1a1a24", height: 1.1 }, false).rotation.y = Math.PI;
  b.figure("worker", [4.6, 0, 8], { ...fig, cloth: "#506070" }, false).rotation.y = -Math.PI / 2;
  return {};
};
