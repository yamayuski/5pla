import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「花火大会のあとの河原」の演出データ。
 * interact 連鎖、zone 発火、人影 hn-hito / hn-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hanabi-taikai-ato-gomi-ro-n7s-wwfe",
  title: "花火大会のあとの河原",
  intro: [
    "花火のあとの河原。",
    "遠い、火薬の匂い。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "花火大会の、あと。ゴミ拾いの、ボランティア。", duration: 5 },
        { type: "objective", text: "ゴミ袋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gomi", label: "ゴミ袋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gomi" }, volume: 0.6 },
        { type: "subtitle", text: "ゴミ袋から、浴衣の袖。誰かの下駄。まだ、あたたかい。", duration: 5 },
        { type: "objective", text: "花火の筒を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsutsu", label: "花火の筒を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tsutsu" }, volume: 0.6 },
        { type: "subtitle", text: "花火の筒。火薬の匂い。燃え尽きたはずの導火線が、短く、なっていく。", duration: 5 },
        { type: "objective", text: "屋台のテントを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yatai", label: "屋台のテントを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "yatai" }, volume: 0.6 },
        { type: "subtitle", text: "屋台のテントの下に、金魚すくいの水槽。水は、血の色。金魚は、白い手。", duration: 5 },
        { type: "objective", text: "ブルーシートを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sheet", label: "ブルーシートを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sheet" }, volume: 0.6 },
        { type: "subtitle", text: "ブルーシートの上に、人の形の、焦げ跡。ぬくもりが、まだ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ぱちっ。火花の音。燃えかすの中から、一粒、火が、跳ねた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hn-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗い川べりに、浴衣の人影。両手に、線香花火。火花は、落ちない。ずっと、手の中に、ある。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hn-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hn-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hn-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "線香花火が、一気に、弾ける。火花の中、人影の顔が、焼けただれた、笑顔に変わり、肩越しに、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hn-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hn-hito2", visible: false },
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
        { type: "lights", group: "hn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "最後の花火の筒が、あなたの足もとで、点火される。堤防の階段に、人の波が、逆流してくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hn-hito2", visible: true },
        { type: "move", target: "hn-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hn-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hn-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hn-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "花火大会のあとの河原",
          text: "「たーまやー」\n翌朝、河原に、新しい焦げ跡。人の形、ひとつ。ちょうど、あなたの立っていた場所に、浴衣の帯が、焼け残っていた。",
        },
      ],
    })),
  ],
};
