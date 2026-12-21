import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「温泉街の射的場」の演出データ。
 * コルク銃 gun / 景品棚 shelf-a・b の interact 連鎖、人影 customer / owner、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shateki-ya-i82q",
  title: "温泉街の射的場",
  intro: [
    "閉まった温泉街の射的場。",
    "提灯の赤い光が、景品の棚を染めている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.3, 8] },
  fog: { color: [0.07, 0.05, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉まったはずの温泉街の射的場。灯りが一つ点いている。コルク銃が、カウンターに。", duration: 5 },
        { type: "objective", text: "コルク銃を取る" },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "gun", label: "コルク銃を取る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gun" }, volume: 0.5 },
        { type: "subtitle", text: "銃口に、コルクが、詰まっている。引き金が、勝手に、重くなる。", duration: 5 },
        { type: "objective", text: "景品を狙う" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shelf-a", label: "一段目を狙う", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shelf-a" }, volume: 0.7 },
        { type: "subtitle", text: "パン。景品が倒れた。札の名前は、あなたの苗字。棚が、一段、こちらへ寄った。", duration: 5 },
        { type: "objective", text: "次を狙う" },
        { type: "heartbeat", bpm: 88 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "customer", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "軒先に、浴衣の客。景品の棚を、じっと見て、笑っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "customer", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "customer", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shelf-b", label: "二段目を狙う", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shelf-b" }, volume: 0.7 },
        { type: "subtitle", text: "また倒れた。札は、あなたの、まだ誰にも教えていない、昔のあだ名。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "o1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "owner", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の障子に、店主の影。「当たり、ですよ」。景品の棚が、顔のすぐ前にある。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "o1-gone",
      when: { type: "lookAway", target: "owner", minAngleDeg: 70 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "owner", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "gallery", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "提灯が、全部、消えた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gallery", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "owner", visible: true },
        { type: "move", target: "owner", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "owner", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "owner" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "owner" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "温泉街の射的場",
          text: "「大当たり」\n翌朝、射的場の景品棚の最上段に、あなたの名前の札を付けた、等身大の人形が、座っていた。",
        },
      ],
    })),
  ],
};
