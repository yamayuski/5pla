import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「避難所の点呼」の演出データ。
 * 名簿 meibo → danbo → bosai → hijo の interact 連鎖、zone 発火の消灯、人影 hinan / yurei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hinanjo-tenko-h6og",
  title: "避難所の点呼",
  intro: [
    "災害の避難所。",
    "遠くで、余震の、軋み。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.045, 0.035], density: 0.03 },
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
        { type: "subtitle", text: "災害の避難所。夜間の点呼係を、引き受ける。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meibo", label: "名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の人数が、一人、多い。増えた名前は、まだ、インクが、濡れている。", duration: 5 },
        { type: "objective", text: "間仕切りを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "danbo", label: "間仕切りを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "danbo" }, volume: 0.6 },
        { type: "subtitle", text: "段ボールの間仕切りの向こうで、誰かが、あなたの名を、小声で、点呼している。", duration: 5 },
        { type: "objective", text: "防災ラジオを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bosai", label: "防災ラジオを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "bosai" }, volume: 0.6 },
        { type: "subtitle", text: "防災ラジオ。「本日の死者・行方不明者は」。読み上げられる名前に、あなたの名が、ある。", duration: 5 },
        { type: "objective", text: "非常灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijo", label: "非常灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hijo" }, volume: 0.6 },
        { type: "subtitle", text: "非常灯が、一つ、消える。毛布の山が、一つ、起き上がる。", duration: 5 },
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
        { type: "subtitle", text: "体育館の照明が、落ちる。非常灯の緑だけで、人影が、増えていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hinan", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "毛布にくるまった人が、一人。名簿に、載っていない。顔だけが、毛布から出て、あなたを、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hinan", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hinan", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yurei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "非常灯の緑の下、全員が、同じ向きに、起き上がる。真ん中の一人が、点呼に、返事をする。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yurei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yurei2", visible: false },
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
        { type: "subtitle", text: "寝ていたはずの全員が、こちらへ、向き直る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yurei2", visible: true },
        { type: "move", target: "yurei2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yurei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yurei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yurei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "避難所の点呼",
          text: "「全員、無事です」\n翌朝、避難所の名簿には、あなたの名前が、一人目として、記されていた。筆跡は、あなたの、ものだった。",
        },
      ],
    })),
  ],
};
