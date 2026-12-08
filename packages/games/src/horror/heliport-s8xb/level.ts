import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 病院屋上のヘリポート（x=-8〜8, z=0〜24）。中央に H の丸 pad、周囲に着陸灯 light-a/b/c（group）。
 * 風向き吹流し sock、点検盤 panel、階段室の扉 stair-door（南）、人影 d1〜d3（パッド上）、pilot。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const concrete = b.mat("#5a5c5e");
  const sky = b.mat("#020406");
  const pad = b.mat("#8a8a80");
  b.room("roof", [0, 0, 12], 16, 24, 8, { floor: concrete, wall: b.mat("#0c1018"), ceiling: sky }, []);
  b.cylinder("pad", 0.05, 10, [0, 0.03, 14], pad, { collide: false });
  b.box("h-bar-l", [0.4, 0.04, 3.4], [-1.2, 0.06, 14], b.mat("#e8e8e0"), { collide: false });
  b.box("h-bar-r", [0.4, 0.04, 3.4], [1.2, 0.06, 14], b.mat("#e8e8e0"), { collide: false });
  b.box("h-bar-m", [2.4, 0.04, 0.4], [0, 0.06, 14], b.mat("#e8e8e0"), { collide: false });
  b.box("stair-hut", [4, 3, 3], [0, 1.5, 0.8], b.mat("#6a6c6e"));
  b.door("stair-door", [-0.45, 0, 2.35], 0.9, 2.1, Math.PI, b.mat("#4a4c4e"), { locked: false, interactive: false });
  b.cylinder("sock-pole", 4, 0.1, [-6, 2, 20], b.mat("#8a8a8a"), { collide: false });

  b.sign("panel", ["着陸灯　点検盤", "A　B　C　すべて　消灯"], [1.0, 0.5], [-1.2, 1.5, 2.4], Math.PI, { bg: "#1c2a1c", fg: "#9fff9f", glow: 0.6 });
  b.sign("light-a", ["着陸灯A　入"], [0.6, 0.25], [-6, 1.2, 8], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("light-b", ["着陸灯B　入"], [0.6, 0.25], [6, 1.2, 14], -Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("light-c", ["着陸灯C　入"], [0.6, 0.25], [-6, 1.2, 20], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("sock", ["吹流し"], [0.8, 0.4], [-6, 3.6, 20], Math.PI / 2, { bg: "#e8683c", fg: "#fff" });

  b.lamp("a", [-5.5, 0.4, 8], "#ffd060", 0.9, 9, true).light.setEnabled(false);
  b.lamp("b", [5.5, 0.4, 14], "#ffd060", 0.9, 9, true).light.setEnabled(false);
  b.lamp("c", [-5.5, 0.4, 20], "#ffd060", 0.9, 9, true).light.setEnabled(false);
  b.lamp("door", [0, 2.4, 3], "#d0e0ff", 0.4, 5, true);

  const fig = { skin: "#aeb0a8", cloth: "#2a3a2a", hair: "#080808", eyes: "#000000", height: 1.0 };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  mk("d1", -2, 12);
  mk("d2", 2, 15);
  mk("d3", 0, 18);
  const pi = b.figure("pilot", [0, 0, 8.5], { ...fig, cloth: "#c88a20" }, false);
  pi.rotation.y = Math.PI;
  return {};
};
