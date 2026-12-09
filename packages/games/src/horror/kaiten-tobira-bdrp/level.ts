import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * オフィスビルの一階ロビー（x=-6〜6, z=0〜18）。入口側（南）に回転扉 revolve（看板）、受付カウンター counter。
 * 案内板 directory、エレベーター扉 lift-door、人影 r1〜r3（受付）、guard（回転扉の中）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#bcbab0");
  const wall = b.mat("#d8d6cc");
  const ceil = b.mat("#e8e6dc");
  const glass = b.mat("#a0b8c0", { alpha: 0.2 });
  b.room("lobby", [0, 0, 9], 12, 18, 4, { floor, wall, ceiling: ceil }, []);
  const g = b.box("glass-front", [4, 2.8, 0.06], [0, 1.4, 1.2], glass);
  g.isPickable = false;
  b.cylinder("revolve-post", 2.6, 0.2, [0, 1.3, 1.2], b.mat("#8a8e92"), { collide: false });
  b.box("counter", [5, 1.1, 0.8], [0, 0.55, 12], b.mat("#6a5a48"));
  b.door("lift-door", [-0.6, 0, 17.9], 1.2, 2.2, 0, b.mat("#8a8e92"), { locked: true, interactive: false });

  b.sign("revolve", ["回転扉", "お静かに　押して　回す"], [1.0, 0.4], [0, 2.4, 1.0], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("directory", ["案内　三階　営業　四階　総務", "夜間　入館者　０名"], [1.8, 0.7], [-5.95, 1.7, 9], Math.PI / 2, { bg: "#101820", fg: "#c0e0ff", glow: 0.5 });
  b.sign("reception", ["受付", "只今　不在"], [1.0, 0.4], [0, 1.5, 11.58], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("lift-sign", ["エレベーター", "夜間　停止中"], [1.2, 0.4], [0, 2.5, 17.8], Math.PI, { bg: "#d8d4c0", fg: "#222" });

  b.lamp("lobby", [-3, 3.8, 5], "#f4f6ff", 0.6, 10, true);
  b.lamp("lobby", [3, 3.8, 12], "#f4f6ff", 0.6, 10, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#060606", eyes: "#000000", height: 1.0 };
  const mk = (n: string, x: number) => {
    const f = b.figure(n, [x, 0, 12.8], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  mk("r1", -2);
  mk("r2", 0);
  mk("r3", 2);
  const gu = b.figure("guard", [0, 0, 3.2], { ...fig, cloth: "#1a2a4a" }, false);
  gu.rotation.y = 0;
  return {};
};
