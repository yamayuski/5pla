import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銀行の貸金庫室（x=-3〜3, z=0〜10）。貸金庫の壁 kinko、利用者名簿 meibo7、鍵の保管 kagi6、防犯カメラ camera10、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c64");
  const wall = b.mat("#787c84");
  const ceil = b.mat("#404450");
  b.room("gk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14161c"), { locked: true, interactive: false });
  b.register("kinko", b.box("kinko", [3.2, 2.2, 0.4], [0, 1.1, 9.7], b.mat("#808890")));
  b.register("meibo7", b.box("meibo7", [0.5, 0.04, 0.4], [-2.0, 0.95, 3], b.mat("#e8e8e0")));
  b.register("kagi6", b.box("kagi6", [0.8, 0.8, 0.3], [2.5, 1.0, 4.5], b.mat("#a08830")));
  b.register("camera10", b.box("camera10", [0.4, 0.3, 0.4], [0, 2.5, 5], b.mat("#202020")));
  b.sign("gk-s", ["貸金庫室", "利用者以外　立入禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a08830", fg: "#201000" });
  b.lamp("gk", [0, 2.5999999999999996, 3.0], "#d8e0f0", 0.09, 6, true);
  b.lamp("gk", [0, 2.5999999999999996, 7.0], "#d8e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("riyousha", [-1.8, 0, 8.4], { ...fig, cloth: "#303038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("riyousha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
