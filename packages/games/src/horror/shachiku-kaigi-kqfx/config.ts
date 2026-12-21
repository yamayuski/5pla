import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「終電後のオンライン会議」の演出データ。
 * interact 連鎖、zone 発火、人影 buka / buka2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shachiku-kaigi-kqfx",
  title: "終電後のオンライン会議",
  intro: [
    "終電後の無人のオフィス。",
    "遠くで、サーバーの低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "終電後のオフィス。海外拠点との、会議に、入る。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monitor4", label: "モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "monitor4" }, volume: 0.6 },
        { type: "subtitle", text: "参加者一覧。全員、同じ名前。あなたの名前の後ろに、番号が、付いている。", duration: 5 },
        { type: "objective", text: "会議用スピーカーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "speaker2", label: "会議用スピーカーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "speaker2" }, volume: 0.6 },
        { type: "subtitle", text: "スピーカーから、自分の声で、資料の、読み上げが、流れる。まだ、書いていない部分まで。", duration: 5 },
        { type: "objective", text: "自席の資料を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shiryo2", label: "自席の資料を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shiryo2" }, volume: 0.6 },
        { type: "subtitle", text: "自席の資料の議事録。最後の行。「全員、退出できません」。", duration: 5 },
        { type: "objective", text: "コーヒーメーカーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "coffee", label: "コーヒーメーカーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "coffee" }, volume: 0.6 },
        { type: "subtitle", text: "コーヒーメーカーが、勝手に、動く。注がれるのは、湯気の立つ、黒い液体。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "空調が、止まる。オフィスの全ての電話が、一回だけ、鳴って、切れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "buka", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓際の席に、スーツの影。カメラの赤いランプの下で、何度も、会釈を、繰り返している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "buka", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "buka", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "buka2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのモニターが、一斉に点灯する。参加者全員の、顔が、画面から、ぬるりと、こちらへ、乗り出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "buka2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "buka2", visible: false },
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
        { type: "lights", group: "sg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "モニターの中の全員が、同時に、画面の向こうから、手を、伸ばしてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "buka2", visible: true },
        { type: "move", target: "buka2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "buka2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "buka2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "buka2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "終電後のオンライン会議",
          text: "「全員、揃いましたね」\n翌朝、出社した社員は、会議の録画を、見つけた。参加者は、全員、同じ顔。ただ一人、録画に、映っていない人がいた。",
        },
      ],
    })),
  ],
};
