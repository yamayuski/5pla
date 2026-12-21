import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「理科準備室の標本棚」の演出データ。
 * interact 連鎖、zone 発火、人影 kagaku-hito / kagaku-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kagaku-shitsu-hyouhon-shunin-jcc4",
  title: "理科準備室の標本棚",
  intro: [
    "夜の理科準備室。",
    "瓶の揺れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の理科準備室。標本を、数える。", duration: 5 },
        { type: "objective", text: "標本棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hyouhon", label: "標本棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hyouhon" }, volume: 0.6 },
        { type: "subtitle", text: "標本の数が、さっきより、一つ、増えている。ラベルは、白紙。", duration: 5 },
        { type: "objective", text: "顕微鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kenbi", label: "顕微鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kenbi" }, volume: 0.6 },
        { type: "subtitle", text: "顕微鏡のプレパラート。のぞくと、人の目が、一つ、ぎょろりと、動く。", duration: 5 },
        { type: "objective", text: "骨格模型を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kokkaku", label: "骨格模型を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kokkaku" }, volume: 0.6 },
        { type: "subtitle", text: "骨格模型の腕の角度が、変わっている。あなたを、指さしている。", duration: 5 },
        { type: "objective", text: "薬品庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yakuhin", label: "薬品庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "yakuhin" }, volume: 0.6 },
        { type: "subtitle", text: "薬品庫の内側から、ノックが、三回。鍵は、かかっている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "標本の瓶の液が、揺れる。誰も、触れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kagaku-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "骨格模型の隣に、白衣の人影。標本の瓶を、いくつも、抱えて、立つ。顔の位置にも、瓶。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kagaku-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kagaku-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kagaku-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "瓶が、一斉に、割れる。白衣の影の頭の瓶の中で、何かが、こちらを、見て、笑う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kagaku-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kagaku-hito2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "準備室の灯りが、消え、標本の瓶が、ぼう、と、緑に、光る。戸が、外から、鍵をかけられる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kagaku-hito2", visible: true },
        { type: "move", target: "kagaku-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kagaku-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kagaku-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kagaku-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "理科準備室の標本棚",
          text: "「ラベル、かいて、あげる」\n翌朝、標本棚の、空の瓶に、新しい白紙ラベルが、貼られていた。「担当教員　あなた」と、あった。",
        },
      ],
    })),
  ],
};
