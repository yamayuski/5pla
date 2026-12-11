import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動物病院の夜間入院室」の演出データ。
 * interact 連鎖、zone 発火、人影 shinsatsu-i / shinsatsu-i2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doubutsu-byoin-yakan-mxs8",
  title: "動物病院の夜間入院室",
  intro: [
    "夜の動物病院。",
    "遠くで、犬の遠吠え。",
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
        { type: "subtitle", text: "夜の動物病院。入院室の様子を、見て回る。", duration: 5 },
        { type: "objective", text: "ケージを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cage", label: "ケージを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "cage" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの動物が、全員、同じ方向。診察室の、閉まった扉の、向こう。", duration: 5 },
        { type: "objective", text: "診察台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shinsatsu", label: "診察台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinsatsu" }, volume: 0.6 },
        { type: "subtitle", text: "診察台のシーツが、凹んでいる。獣の毛が、一本、人の髪に、変わる。", duration: 5 },
        { type: "objective", text: "薬品棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kusuri3", label: "薬品棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kusuri3" }, volume: 0.6 },
        { type: "subtitle", text: "薬品棚の「安楽死」の薬。一本、足りない。冷蔵庫には、誰かの名前が、貼られている。", duration: 5 },
        { type: "objective", text: "カルテを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "karte3", label: "カルテを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "karte3" }, volume: 0.6 },
        { type: "subtitle", text: "カルテの氏名欄。「あなた」。症状は、「人間のにおいがする」。", duration: 5 },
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
        { type: "subtitle", text: "ケージの中の犬が、鳴きやむ。耳を伏せて、診察室の方を、向く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shinsatsu-i", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "診察台の脇に、白衣の人影。四つん這いで、犬のように、鼻を鳴らしながら、あなたの匂いを、追っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shinsatsu-i", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shinsatsu-i", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shinsatsu-i2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのケージの扉が、一斉に開く。無数の目が、闇に光り、それらは、人の目だった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shinsatsu-i2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shinsatsu-i2", visible: false },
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
        { type: "lights", group: "db", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "診察室の扉が、ゆっくり、開く。ケージの動物たちが、一斉に、唸り出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "db", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shinsatsu-i2", visible: true },
        { type: "move", target: "shinsatsu-i2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shinsatsu-i2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinsatsu-i2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinsatsu-i2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動物病院の夜間入院室",
          text: "「くぅん」\n翌朝、ケージに、新しい入院患者が、いた。首輪に、あなたの名前が、あった。",
        },
      ],
    })),
  ],
};
