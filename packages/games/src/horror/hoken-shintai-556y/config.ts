import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保健室の身長計」の演出データ。
 * 記録簿 ledger / 身長計 meter / 薬品棚 shelf の interact 連鎖、zone 発火のベッド音、人影 pupil / nurse、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoken-shintai-556y",
  title: "保健室の身長計",
  intro: [
    "放課後の保健室。",
    "消毒液の匂いに、少しだけ、土の匂いが混じっている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 6] },
  fog: { color: [0.07, 0.07, 0.07], density: 0.01 },
  ambient: { intensity: 0.28, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "放課後の保健室。養護の先生から、身体測定の記録簿の整理を頼まれた。", duration: 5 },
        { type: "objective", text: "記録簿を開く" },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "ledger", label: "記録簿を開く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ledger" }, volume: 0.5 },
        { type: "subtitle", text: "今日の欄に、名前のない行。身長が、毎ページ、一センチずつ、縮んでいる。", duration: 5 },
        { type: "objective", text: "身長計に乗る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "meter", label: "身長計に乗る", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "meter" }, volume: 0.6 },
        { type: "subtitle", text: "百六十八。もう一度。百六十七。足元の台が、沈んでいる。", duration: 5 },
        { type: "objective", text: "薬品棚を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [2.8, 0, 5.5], radius: 2.2 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カーテンの向こうで、きし、きし、と、ベッドが鳴る。小さな足が、つま先立ちをする音。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shelf", label: "薬品棚を見る", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shelf" }, volume: 0.7 },
        { type: "subtitle", text: "瓶のラベルが全部「成長期」。割れた一本の中身が、床を、ベッドの方へ、流れていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "pupil", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "カーテンの下に、小さな足。ゆっくり、背が、伸びていく。カーテンが、持ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "pupil", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "pupil", visible: false },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "hoken", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "身長計が、ひとりでに、ガシャン、と、あなたの背丈まで下りた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hoken", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nurse", visible: true },
        { type: "move", target: "nurse", to: [3.7, 0, 2.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nurse", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nurse" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nurse" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保健室の身長計",
          text: "「はい、次の人。測りますよ」\n翌朝、保健室の記録簿には、あなたの名前と、「身長　測定不能」の文字が書き足されていた。",
        },
      ],
    })),
  ],
};
