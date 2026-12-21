import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜勤の保育園お昼寝室」の演出データ。
 * interact 連鎖、zone 発火、人影 hoiku-hito / hoiku-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokubutsu-inu-sanpo-d3ku-rtxt",
  title: "夜勤の保育園お昼寝室",
  intro: [
    "夜間保育の午睡室。",
    "寝息が、重なる。",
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
        { type: "subtitle", text: "夜間保育の午睡室。寝息を、数える。", duration: 5 },
        { type: "objective", text: "園児用布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon", label: "園児用布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "布団を数える。六つ。寝息を数える。七つ。大人の寝息は、毛布の下から。", duration: 5 },
        { type: "objective", text: "ベビーベッドを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bed", label: "ベビーベッドを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "bed" }, volume: 0.6 },
        { type: "subtitle", text: "ベビーベッドのメリーが、勝手に、回る。曲が、聞き覚えのない、子守唄。", duration: 5 },
        { type: "objective", text: "連絡帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "renraku", label: "連絡帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "renraku" }, volume: 0.6 },
        { type: "subtitle", text: "連絡帳の本日の欄。「お迎えは、いりません」。迎えの名前が、あなた。", duration: 5 },
        { type: "objective", text: "おもちゃ箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "omocha", label: "おもちゃ箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "omocha" }, volume: 0.6 },
        { type: "subtitle", text: "おもちゃ箱が、ことり、と、鳴る。中から、笑い声が、ひとつ。", duration: 5 },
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
        { type: "subtitle", text: "小さな寝息が、揃っている。その中に、一つだけ、深い、大人の呼吸。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hoiku-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "布団の列の端、大きな人影が、園児の枕元に、座り込んでいる。子守唄の、メロディだけが、低く、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hoiku-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hoiku-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hoiku-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "オルゴールが、鳴り止む。大きな人影が、すぐ、後ろで、子守唄の、続きを、囁く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hoiku-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hoiku-hito2", visible: false },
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
        { type: "lights", group: "hi", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "午睡室の扉が、静かに、閉まる。園児の布団が、一斉に、めくれる。中は、すべて、空。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hi", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hoiku-hito2", visible: true },
        { type: "move", target: "hoiku-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hoiku-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoiku-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoiku-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜勤の保育園お昼寝室",
          text: "「ねんねんころりよ」\n翌朝、午睡室の布団の列の端に、大人用の、あなたの、寝間着だけが、きちんと、畳んで、置かれていた。",
        },
      ],
    })),
  ],
};
