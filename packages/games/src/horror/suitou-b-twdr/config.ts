import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「三十段目で振り返らないで」の演出データ。
 * interact 連鎖、zone 発火、人影 st-hito / st-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suitou-b-twdr",
  title: "三十段目で振り返らないで",
  intro: [
    "夜の廃校舎の屋上。",
    "風の音、遠い犬の声。",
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
        { type: "subtitle", text: "深夜の見回り。屋上のタンク点検で、梯子に手をかける。", duration: 5 },
        { type: "objective", text: "鉄梯子を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hashigo", label: "鉄梯子を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hashigo" }, volume: 0.6 },
        { type: "subtitle", text: "梯子が、下から、ぎしりと、軋む。", duration: 5 },
        { type: "objective", text: "貯水タンクを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tank", label: "貯水タンクを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tank" }, volume: 0.6 },
        { type: "subtitle", text: "貯水タンクの中で、水が、とぷんと、揺れる。", duration: 5 },
        { type: "objective", text: "柵を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "saku", label: "柵を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "saku" }, volume: 0.6 },
        { type: "subtitle", text: "柵が、風もないのに、がたがた、鳴る。", duration: 5 },
        { type: "objective", text: "給水ポンプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "pump", label: "給水ポンプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "pump" }, volume: 0.6 },
        { type: "subtitle", text: "ポンプが、突然、うなり出す。", duration: 5 },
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
        { type: "subtitle", text: "梯子の段が、上るたび、増えている。数えた数と、足音の数が、合わない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "st-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "屋上の柵の外側。制服の人影が、足場のない宙に立ち、背中を向けたまま、あなたと同じ速さで、数を数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "st-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "st-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "st-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "制服の人影が、首だけ百八十度ねじって、振り返り、柵を越えて、一気にあなたの目の前まで滑り込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "st-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "st-hito2", visible: false },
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
        { type: "lights", group: "st", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段室の扉が、風で、ばたんと、閉まる。屋上の灯りが、ひとつずつ、落ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "st", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "st-hito2", visible: true },
        { type: "move", target: "st-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "st-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "st-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "st-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "三十段目で振り返らないで",
          text: "「三十一」\n翌朝、梯子の三十一段目に、あなたの上履きが、片方だけ、残されている。",
        },
      ],
    })),
  ],
};
