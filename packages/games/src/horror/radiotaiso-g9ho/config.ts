import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ラジオ体操」の演出データ。
 * 公園灯 group park、朝焼け group dawn、出席カード card0〜2（切り替え）とスタンプの看板 stamp（interact）、人影 p1〜p6 / leader。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "radiotaiso-g9ho",
  title: "ラジオ体操",
  intro: [
    "夏休みの早朝。朝焼けが始まる前に、ラジオ体操の集合場所の公園へ来た。",
    "出席カードを、スタンプ台でもらう。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 14] },
  fog: { color: [0.1, 0.1, 0.14], density: 0.018 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.25 },
        { type: "subtitle", text: "夏休みの早朝。眠い目をこすって、公園のラジオ体操へ来た。", duration: 5 },
        { type: "objective", text: "出席カードにスタンプをもらい、体操に加わる" },
      ],
    },
    {
      id: "stamp1",
      when: { type: "interact", target: "stamp", label: "スタンプを押す", maxDistance: 3 },
      unless: ["stamp2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "card0", visible: false },
        { type: "visible", target: "card1", visible: true },
        { type: "subtitle", text: "スタンプを押す。……カードの欄は、八つも、埋まっている。まだ、今日は、初日のはず。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "radio",
      when: { type: "time", at: 35 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.5 },
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "ラジカセから、体操の歌が流れ始めた。……テープが、逆回しのように、ゆがんでいる。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "p1", visible: true },
        { type: "visible", target: "p2", visible: true },
        { type: "visible", target: "p3", visible: true },
        { type: "subtitle", text: "参加者が、並んでいる。顔が、朝霧で、よく見えない。みな、少しずつ、動きが、ずれている。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "p-gone",
      when: { type: "lookAway", target: "p1", minAngleDeg: 65 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "p4", visible: true },
        { type: "visible", target: "p5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "人数が、増えた。さっきの人たちは、まだ、そこにいる。", duration: 5 },
      ],
    },
    {
      id: "stamp2",
      when: { type: "interact", target: "stamp", label: "スタンプを押す", maxDistance: 3 },
      requires: ["stamp1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "card1", visible: false },
        { type: "visible", target: "card2", visible: true },
        { type: "subtitle", text: "カードの「あなたの欄」が、全部、押されている。……あなたは、まだ、何も、押していない。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "count",
      when: { type: "time", at: 130 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.6 },
        { type: "subtitle", text: "「いち、にい、さん、し」……全員の声が、揃っている。ただ、数が、一つ、多い。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "visible", target: "p6", visible: true },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "park", on: false },
        { type: "lights", group: "dawn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "face", target: "p1" },
        { type: "face", target: "p2" },
        { type: "face", target: "p3" },
        { type: "face", target: "p4" },
        { type: "face", target: "p5" },
        { type: "face", target: "p6" },
        { type: "subtitle", text: "街灯が消え、東の空が、赤く、染まった。参加者全員が、こちらを向いて、動きを止めている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "台の上の人を、見る" },
      ],
    },
    {
      id: "leader",
      when: { type: "time", at: 200 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "leader", visible: true },
        { type: "face", target: "leader" },
        { type: "sound", sound: "whisper", at: { node: "leader" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "台の上に、指導役の人が立っている。ずっと、前から、そこにいたように。「最後は、深呼吸ですよ」", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "leader", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["leader"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "leader" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "leader" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ラジオ体操",
          text: "夏休みの終わり、出席カードは、すべての欄が、押されていた。\n参加者名簿には、あなたの名前の隣に、もう一人分の、同じ名前が、書かれていた。",
        },
      ],
    })),
  ],
};
