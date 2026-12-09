import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 駅前広場（x=-8〜8, z=0〜24）。中央に待ち合わせの像 statue（台座と像）、時計塔 clock-tower、ベンチ。
 * 時計 clock（看板）、スマホの通知 phone（看板）、人影 w1〜w4（広場）、friend（遠くの友人）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const stone = b.mat("#6a6a68");
  const sky = b.mat("#04060c");
  b.room("plaza", [0, 0, 12], 16, 24, 7, { floor: stone, wall: b.mat("#0c1018"), ceiling: sky }, []);
  b.box("pedestal", [1.4, 1.2, 1.4], [0, 0.6, 12], b.mat("#8a8a88"));
  b.cylinder("statue", 1.6, 0.6, [0, 2.0, 12], b.mat("#6a5a4a"), { collide: false });
  b.cylinder("clock-pole", 5, 0.4, [-4, 2.5, 6], b.mat("#5a5a5a"));
  for (let i = 0; i < 3; i++) {
    b.box("bench-" + i, [1.8, 0.45, 0.5], [-5 + i * 5, 0.23, 20], b.mat("#6a4a30"), { collide: false });
  }
  b.sign("clock", ["午前　一時二十分"], [0.8, 0.35], [-4, 4.0, 5.7], Math.PI, { bg: "#101010", fg: "#ffd040", glow: 0.7 });
  b.sign("phone", ["「あと十分で着く」", "既読　つかない"], [0.7, 0.4], [0, 1.4, 1.0], 0, { bg: "#d8e8f8", fg: "#222" });
  b.sign("statue-sign", ["待ち合わせの像", "ここで会いましょう"], [1.0, 0.4], [0, 0.9, 11.28], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("last", ["終電　出発済み"], [1.2, 0.3], [0, 2.4, 23.9], Math.PI, { bg: "#d8d4c0", fg: "#222" });

  b.lamp("plaza", [-4, 5.0, 6], "#ffe0a0", 0.6, 11, true);
  b.lamp("plaza", [4, 5.0, 16], "#ffe0a0", 0.6, 11, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#060606", eyes: "#000000", height: 1.0 };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  mk("w1", -3, 14);
  mk("w2", 3, 15);
  mk("w3", -1, 17);
  mk("w4", 2, 19);
  const fr = b.figure("friend", [0, 0, 22], { ...fig, cloth: "#c8a888", longHair: true }, false);
  fr.rotation.y = Math.PI;
  return {};
};
