import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防風林の番小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 bofu-hito / bofu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bofurin-banya-kaze-1owg",
  title: "防風林の番小屋",
  intro: [
    "無風の防風林。",
    "遠くの、波の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "風の止んだ夜。番小屋で、見張る。", duration: 5 },
        { type: "objective", text: "風向計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fuukou", label: "風向計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "fuukou" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の「異常なし」の欄に、あなたの筆跡で、「人数　増加」。書いた覚えがない。", duration: 5 },
        { type: "objective", text: "薪ストーブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "maki", label: "薪ストーブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "maki" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡をのぞくと、木立の人影が、さっきより、三歩、近い。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sougan", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sougan" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、揺れない。煙が、真上ではなく、こちらへ、流れる。", duration: 5 },
        { type: "objective", text: "日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi", label: "日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "風向計の針が、ゆっくり、あなたの方へ、回る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "風向計が、ぴたりと止まった。木の葉の音が、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bofu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の木立の間、同じ背丈の人影が、等間隔で、並ぶ。全員、海のほうを、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bofu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bofu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bofu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "風が、一斉に、吹く。木立の人影が、一斉に、こちらへ、振り向く。目も、鼻も、ない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bofu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bofu-hito2", visible: false },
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
        { type: "lights", group: "bf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の周りの木立が、無風のまま、ざわめく。人影の輪が、少しずつ、狭まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bofu-hito2", visible: true },
        { type: "move", target: "bofu-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bofu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bofu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bofu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防風林の番小屋",
          text: "「かぜが、やんだね」\n翌朝、防風林の木が、一本、増えていた。幹に、あなたの顔の形の、こぶがあった。",
        },
      ],
    })),
  ],
};
