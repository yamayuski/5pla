import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ファミレスのドリンクバー」の演出データ。
 * interact 連鎖、zone 発火、人影 fr-hito / fr-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "famiresu-drinkbar-a1-2jap",
  title: "ファミレスのドリンクバー",
  intro: [
    "深夜のファミレス。",
    "冷蔵ケースの、モーター音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "深夜のファミレス。ドリンクバーに、飲み物を、取りに行く。", duration: 5 },
        { type: "objective", text: "ドリンクバーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "drink", label: "ドリンクバーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "drink" }, volume: 0.6 },
        { type: "subtitle", text: "テーブルに、頼んでいない、ハンバーグ。ナイフが、立っている。まだ、湯気。", duration: 5 },
        { type: "objective", text: "テーブル席を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seat", label: "テーブル席を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "seat" }, volume: 0.6 },
        { type: "subtitle", text: "呼び出しボタンが、勝手に、鳴る。画面の、席番号は、あなたの、席。", duration: 5 },
        { type: "objective", text: "呼び出しボタンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "button", label: "呼び出しボタンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "button" }, volume: 0.6 },
        { type: "subtitle", text: "レジの、レシートが、止まらない。品目は、すべて、あなたの、人生の出来事。", duration: 5 },
        { type: "objective", text: "レジを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reji", label: "レジを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "reji" }, volume: 0.6 },
        { type: "subtitle", text: "ドリンクバーの全ボタンが、同時に、点灯。機械が、あなたの名を、呼ぶ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "グラスに、黒い、とろりとした液体。氷が、ひとつ、目玉のように、浮かぶ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fr-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の席、エプロン姿の人影。注文票を、持ったまま、あなたの方を、向いて、固まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fr-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fr-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fr-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "店員が、料理の皿を、山のように持ち、駆け寄る。皿の上は、すべて、あなたの、顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fr-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fr-hito2", visible: false },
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
        { type: "lights", group: "fr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出入口の自動ドアが、開かない。BGMが、ゆっくり、遅くなり、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fr-hito2", visible: true },
        { type: "move", target: "fr-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fr-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fr-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fr-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ファミレスのドリンクバー",
          text: "「ご注文は、以上で、よろしいですか？」\n翌朝、ファミレスのテーブルに、手つかずの、ハンバーグ。席の向かいに、あなたの、メガネ。",
        },
      ],
    })),
  ],
};
