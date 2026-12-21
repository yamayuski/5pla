import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貯水槽の点検口」の演出データ。
 * 配管盤 panel / 点検口 hatch / 貯水槽 tank / 鉄扉 steel の interact 連鎖、人影 child / resident、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chosuiso-tenken-nc9n",
  title: "貯水槽の点検口",
  intro: [
    "マンションの屋上。夜の、年次点検。",
    "貯水槽のポンプが、低く、唸っている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.05, 0.06, 0.09], density: 0.015 },
  ambient: { intensity: 0.16, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "マンションの屋上。夜、貯水槽の年次点検。ポンプの低い音が、足元から、響く。", duration: 5 },
        { type: "objective", text: "配管盤を確かめる" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "panel", label: "配管盤を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "panel" }, volume: 0.5 },
        { type: "subtitle", text: "給水の使用量が、住戸数より、一戸ぶん、多い。誰も入居していない、十三階。", duration: 5 },
        { type: "objective", text: "点検口を開ける" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "hatch", label: "点検口を開ける", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hatch" }, volume: 0.7 },
        { type: "subtitle", text: "水面に、自分の顔。その背後に、もう一人の顔。振り返ると、誰も、いない。", duration: 5 },
        { type: "objective", text: "もう一度覗く" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "h2",
      when: { type: "interact", target: "tank", label: "もう一度覗く", maxDistance: 3 },
      requires: ["h1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tank" }, volume: 0.7 },
        { type: "subtitle", text: "水面に、背後の人が、三人。全員、屋上の、住人の部屋着。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "child", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "給水ポンプの陰に、子供の影。裸足で、水たまりを、踏んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "child", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "child", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "steel", label: "屋上の鉄扉を見る", maxDistance: 3 },
      requires: ["h1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "steel" }, volume: 0.8 },
        { type: "subtitle", text: "鉄扉の向こうから、ノック。エレベーターは、十三階で、止まったまま。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 148 },
      actions: [
        { type: "visible", target: "resident", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "貯水槽の裏に、部屋着の住人。足元から、水が、広がっている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "resident", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "resident", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "okujo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "貯水槽の水が、一斉に、溢れ出した。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "okujo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "resident", visible: true },
        { type: "move", target: "resident", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "resident", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "resident" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "resident" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貯水槽の点検口",
          text: "「十三階の者です。新しく、入居しました」\n翌朝の水質検査の結果は、全項目、異常なし。管理簿には、十三階に、あなたの名前で、入居の記録が追加されていた。",
        },
      ],
    })),
  ],
};
