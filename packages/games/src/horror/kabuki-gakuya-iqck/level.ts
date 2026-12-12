import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 芝居小屋の楽屋と舞台袖（x=-3〜3, z=0〜12）。鏡台 kyodai2, 衣装掛け isho, 拍子木 hyoshigi, 花道の幕 maku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a3a3a");
  const wall = b.mat("#8a504a");
  const ceil = b.mat("#4a2828");
  b.room("kb2", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0606"), { locked: true, interactive: false });
  b.register("kyodai2", b.box("kyodai2", [1.4, 1.4, 0.5], [-2.0, 0.7, 4], b.mat("#4a2a1a")));
  b.register("isho", b.box("isho", [1.6, 1.8, 0.4], [2.2, 0.9, 4], b.mat("#a03040")));
  b.register("hyoshigi", b.box("hyoshigi", [0.3, 0.05, 0.1], [2.4, 0.9, 8], b.mat("#c8a060")));
  b.register("maku", b.box("maku", [2.0, 2.4, 0.1], [-1.0, 1.2, 11.8], b.mat("#2a4a6a")));
  b.sign("kb2-s", ["楽屋", "役者　以外　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a3030", fg: "#ffffff" });
  b.lamp("kb2", [0, 3.0, 3.5999999999999996], "#ffd0a0", 0.09, 6, true);
  b.lamp("kb2", [0, 3.0, 8.399999999999999], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onnagata", [-1.6, 0, 9.8], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onnagata2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
