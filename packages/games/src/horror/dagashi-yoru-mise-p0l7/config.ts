import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「駄菓子屋の奥の間」の演出データ。
 * ガチャ gacha → okashi → reji2 → fusuma の interact 連鎖、zone 発火の風鈴、人影 kodomo2 / baasan、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dagashi-yoru-mise-p0l7",
  title: "駄菓子屋の奥の間",
  intro: [
    "夏の夕暮れの駄菓子屋。",
    "遠くの、蝉の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.05, 0.04], density: 0.015 },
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
        { type: "subtitle", text: "夏の夕方。駄菓子屋の店番を、頼まれる。", duration: 5 },
        { type: "objective", text: "ガチャを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gacha", label: "ガチャを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gacha" }, volume: 0.6 },
        { type: "subtitle", text: "ガチャが、勝手に、回る。出てきたカプセルの中は、小さな、乳歯。", duration: 5 },
        { type: "objective", text: "お菓子の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "okashi", label: "お菓子の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "okashi" }, volume: 0.6 },
        { type: "subtitle", text: "お菓子の賞味期限が、全て、昭和。最後の一つだけ、今日の日付。あなたの名前入り。", duration: 5 },
        { type: "objective", text: "レジ台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "reji2", label: "レジ台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "reji2" }, volume: 0.6 },
        { type: "subtitle", text: "レジの売上帳。今日の客は、「一名」。その名前が、あなたの子供の頃のあだ名。", duration: 5 },
        { type: "objective", text: "襖を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fusuma", label: "襖を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "fusuma" }, volume: 0.6 },
        { type: "subtitle", text: "襖の向こうで、数える声。「いち、に」。足音は、畳を、這っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "店先の風鈴が、風もないのに、鳴り止まない。夕暮れの光が、一気に、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "店の隅に、麦わら帽子の子供。ガチャの前で、背を向けて、ずっと、同じ硬貨を、握っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "baasan", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の襖が、すっと開き、割烹着の老女。笑顔のまま、釣り銭を、数えながら、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "baasan", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "baasan", visible: false },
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
        { type: "lights", group: "dg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ガチャの音が、店中で、同時に、鳴り響く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "baasan", visible: true },
        { type: "move", target: "baasan", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "baasan", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "baasan" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "baasan" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "駄菓子屋の奥の間",
          text: "「おつりだよ」\n翌朝、駄菓子屋に、新しい子供の人形が、置かれていた。麦わら帽子と、サンダル。あなたの名札が、ついていた。",
        },
      ],
    })),
  ],
};
