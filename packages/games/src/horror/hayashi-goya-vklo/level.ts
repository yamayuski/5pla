import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 祭囃子の練習小屋（x=-4〜4, z=0〜14）。奥に大太鼓 drum、周囲に締太鼓 shime-1〜shime-3、笛 flute（看板）。
 * 山車の写真 photo、時計 clock、人影 player1〜player3（太鼓の陰）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#6a4a2a");
  const floor = b.mat("#8a6a42");
  const wall = b.mat("#c8b890");
  const red = b.mat("#8a2a2a");
  b.room("hut", [0, 0, 7], 8, 14, 3, { floor, wall, ceiling: b.mat("#4a3a28") }, []);
  b.door("entrance", [-0.45, 0, 0.1], 0.9, 2.0, 0, wood, { locked: false, interactive: false });
  const drum = b.cylinder("drum", 1.0, 1.4, [0, 0.5, 11], red);
  b.register("drum", drum);
  [-2.5, 0, 2.5].forEach((x, i) => {
    const s = b.cylinder("shime-" + (i + 1), 0.4, 0.5, [x, 0.5, 7], red);
    b.register("shime-" + (i + 1), s);
  });
  b.sign("flute", ["笛　一管"], [0.4, 0.2], [3.95, 1.5, 4], -Math.PI / 2, { bg: "#e8e0c8", fg: "#222" });
  b.sign("photo", ["昨年の山車", "祭り　前夜"], [1.2, 0.8], [0, 1.8, 13.95], Math.PI, { bg: "#d8d0b0", fg: "#222" });
  b.sign("clock", ["午前　二時"], [0.7, 0.3], [-3.95, 2.0, 7], Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.sign("rule", ["稽古は　二十二時まで", "太鼓を叩く時は　笛を止める"], [1.6, 0.45], [0, 2.2, 0.12], 0, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("hut", [0, 2.7, 4], "#ffd890", 0.4, 8, true);
  b.lamp("hut", [0, 2.7, 10], "#ffd890", 0.4, 8, true);

  const fig = { skin: "#b8b4ac", cloth: "#c8c8d0", hair: "#060606", eyes: "#000000", height: 1.0 };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  mk("player1", -3, 8.5);
  mk("player2", 3, 8.5);
  mk("player3", 0, 12.5);
  return {};
};
