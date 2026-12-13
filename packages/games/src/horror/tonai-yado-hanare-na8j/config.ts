import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅先の宿の離れ」の演出データ。
 * interact 連鎖、zone 発火、人影 yado-hito / yado-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tonai-yado-hanare-na8j",
  title: "旅先の宿の離れ",
  intro: [
    "旅先の宿の離れ。",
    "虫の声。",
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
        { type: "subtitle", text: "離れに、案内された夜。荷を、解く。", duration: 5 },
        { type: "objective", text: "座卓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "zataku", label: "座卓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "zataku" }, volume: 0.6 },
        { type: "subtitle", text: "宿帳に、あなたの名前。宿泊日が、毎晩、一日ずつ、増えている。", duration: 5 },
        { type: "objective", text: "襖を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fusuma", label: "襖を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "fusuma" }, volume: 0.6 },
        { type: "subtitle", text: "襖の向こうの部屋の数が、増えている。さっきは、二間。今は、三間。", duration: 5 },
        { type: "objective", text: "行燈を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "andon", label: "行燈を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "andon" }, volume: 0.6 },
        { type: "subtitle", text: "行燈が、勝手に、一つ、点く。奥の間の行燈が、順に、点き、近づく。", duration: 5 },
        { type: "objective", text: "宿帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yadocho", label: "宿帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yadocho" }, volume: 0.6 },
        { type: "subtitle", text: "布団が、ひとりでに、敷かれた。枕が、二つ。", duration: 5 },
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
        { type: "subtitle", text: "仲居が、「ごゆっくり」と言って、襖を閉めた。足音は、部屋の中へ、続いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yado-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の襖の隙間に、仲居の人影。正座の姿勢で、顔だけを、こちらに、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yado-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yado-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yado-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "襖が、全て、一斉に開く。奥の間に、同じ顔の仲居が、無数に並び、一斉に、頭を下げる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yado-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yado-hito2", visible: false },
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
        { type: "lights", group: "th", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "外の廊下の灯りが、消える。出口の障子に、仲居の影が、重なり、閂が、下りる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "th", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yado-hito2", visible: true },
        { type: "move", target: "yado-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yado-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yado-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yado-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅先の宿の離れ",
          text: "「ごゆっくり、おやすみ、なさいませ」\n翌朝、離れの布団は、もぬけの殻。宿帳には、「連泊　無期限」と、書かれていた。",
        },
      ],
    })),
  ],
};
