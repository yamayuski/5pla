import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「公民館の体操教室」の演出データ。
 * interact 連鎖、zone 発火、人影 kouminkan-hito / kouminkan-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kakeru-mugen-kenpou-hall-eb42",
  title: "公民館の体操教室",
  intro: [
    "夜の公民館。",
    "体操の音楽。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "公民館の夜。体操教室の、片づけ。", duration: 5 },
        { type: "objective", text: "ラジカセを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "radio", label: "ラジカセを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "ラジカセのテープが、勝手に、巻き戻る。再生ボタンが、ゆっくり、沈む。", duration: 5 },
        { type: "objective", text: "大鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagami", label: "大鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "大鏡に、受講者の列。数えると、十二人。ホールには、あなた一人。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、一枚、へこんでいる。体操の、掛け声が、真後ろから、聞こえる。", duration: 5 },
        { type: "objective", text: "出席簿を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shusseki", label: "出席簿を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shusseki" }, volume: 0.6 },
        { type: "subtitle", text: "出席簿の欄が、全部、丸。最後の行の名前は、あなた。時刻は、今。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ラジオ体操の前奏が、流れた。ラジカセの、電源は、抜いてあるのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kouminkan-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "大鏡の端、体操服の人影。音楽に合わせ、腕を、ゆっくり、回している。鏡には、映っていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kouminkan-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kouminkan-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kouminkan-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "音楽が、割れて、止まる。大鏡の中の人影が、全員、同時に、こちらへ、振り向く。鏡の外にも、一人。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kouminkan-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kouminkan-hito2", visible: false },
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
        { type: "lights", group: "kh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "公民館の戸が、静かに、閉まる。ラジオ体操の音楽が、大音量に。大鏡の人影が、すべて、あなたと、同じ動きを、始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kouminkan-hito2", visible: true },
        { type: "move", target: "kouminkan-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kouminkan-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouminkan-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouminkan-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "公民館の体操教室",
          text: "「はい、いっしょに、いち、に、さん」\n翌朝、公民館の大鏡の前に、あなたの靴が、揃えて、置かれていた。鏡の中の列の最後尾に、あなたに似た、人影。",
        },
      ],
    })),
  ],
};
