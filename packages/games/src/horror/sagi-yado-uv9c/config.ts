import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「野鳥観察小屋の夜」の演出データ。
 * interact 連鎖、zone 発火、人影 kangaisha / kangaisha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sagi-yado-uv9c",
  title: "野鳥観察小屋の夜",
  intro: [
    "夜明け前の湿原の観察小屋。",
    "遠くで、葦の擦れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.0] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "湿原の観察小屋。夜明けを、待つ。", duration: 5 },
        { type: "objective", text: "覗き窓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nozoki2", label: "覗き窓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nozoki2" }, volume: 0.6 },
        { type: "subtitle", text: "観察ノートに、今朝の記録。「人間　一羽。小屋の中」。筆跡は、あなた。", duration: 5 },
        { type: "objective", text: "観察ノートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "note2", label: "観察ノートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "note2" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡を覗く。葦原に、白い顔。顔が、こちらを、同じ倍率で、見ている。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sougankyou2", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sougankyou2" }, volume: 0.6 },
        { type: "subtitle", text: "覗き窓の外の水面に、足の形の、波紋。小屋に向かって、近づく。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bench6", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "bench6" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの下から、鳥の羽音。出てきたのは、人の手の、形の羽。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鳥の声が、ぴたりと、止む。湿原が、不自然に、静まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kangaisha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "葦原の向こうの水面に、人が立っている。膝まで水に浸かり、双眼鏡を、こちらに、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kangaisha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kangaisha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kangaisha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "覗き窓の蓋が、全て、一斉に、開く。窓の外に、無数の、双眼鏡の目が、並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kangaisha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kangaisha2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "sg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の壁を、外から、くちばしで、つつくような、音が、一斉に、始まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kangaisha2", visible: true },
        { type: "move", target: "kangaisha2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kangaisha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kangaisha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kangaisha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "野鳥観察小屋の夜",
          text: "「ピーチク、ぱーちく」\n翌朝、観察小屋のノートに、新しい観察記録が、追加されていた。「観察対象　一名。小屋の中で、羽化中」。",
        },
      ],
    })),
  ],
};
