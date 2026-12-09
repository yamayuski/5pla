import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 田舎の家の縁側と庭（x=-6〜6, z=0〜22）。縁側（z=0〜4）は板敷き、庭は土。風鈴 furin、スイカ plate、蚊取り線香 coil。
 * 庭の人影 y1〜y3（暗がり）、仏間の障子 shoji、飛び石 stone-1〜3。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#8a6a40");
  const earth = b.mat("#3a3226");
  const wall = b.mat("#d0c4a0");
  const sky = b.mat("#04060c");
  b.room("yard", [0, 0, 13], 12, 18, 5, { floor: earth, wall: b.mat("#0c1410"), ceiling: sky }, []);
  b.box("deck", [12, 0.15, 4], [0, 0.07, 2], wood, { collide: false });
  b.box("house-wall", [12, 3, 0.2], [0, 1.5, -0.1], wall);
  b.box("eave", [12, 0.2, 2], [0, 2.7, 1.5], b.mat("#4a3a28"), { collide: false });
  b.box("table", [1.0, 0.4, 0.8], [-1.5, 0.35, 2], b.mat("#6a4a30"));
  b.sign("plate", ["スイカ　四切れ"], [0.4, 0.2], [-1.5, 0.7, 1.55], Math.PI, { bg: "#c8382c", fg: "#fff" });
  b.sign("furin", ["風鈴"], [0.25, 0.4], [1.5, 2.2, 1.5], Math.PI, { bg: "#a8d0e0", fg: "#224" });
  b.sign("coil", ["蚊取り線香"], [0.4, 0.2], [2.5, 0.35, 2], Math.PI, { bg: "#6a8a4a", fg: "#fff" });
  b.sign("shoji", ["仏間"], [0.6, 0.3], [0, 2.3, 0.05], 0, { bg: "#f0e8d0", fg: "#222" });
  b.sign("calendar", ["八月　十五日", "お盆　迎え火"], [0.5, 0.7], [-4, 1.5, 0.05], 0, { bg: "#f8f4e0", fg: "#822" });
  b.box("lantern-pole", [0.1, 1.0, 0.1], [4, 0.5, 6], b.mat("#6a4a30"));
  for (let i = 0; i < 3; i++) {
    b.box("stone-" + (i + 1), [0.6, 0.1, 0.6], [0, 0.05, 6 + i * 4], b.mat("#6a6a60"), { collide: false });
  }
  b.lamp("deck", [0, 2.5, 2], "#ffd890", 0.5, 7, true);
  b.lamp("yard", [4, 1.2, 6], "#ff8a40", 0.4, 6, true);

  const fig = { skin: "#b8b4ac", cloth: "#e8e8e0", hair: "#060606", eyes: "#000000", height: 1.0 };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  mk("y1", -3, 18);
  mk("y2", 0, 20);
  mk("y3", 3, 17);
  return {};
};
