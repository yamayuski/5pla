import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カラオケ店の延長」の演出データ。
 * interact 連鎖、zone 発火、人影 kr2-hito / kr2-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "karaoke-rouka-w3-om1c",
  title: "カラオケ店の延長",
  intro: [
    "深夜のカラオケ店。",
    "遠いメロディ、ハウリング。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "閉店後のカラオケ店で、忘れ物を点検する。", duration: 5 },
        { type: "objective", text: "ルームの扉を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "room2", label: "ルームの扉を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "room2" }, volume: 0.6 },
        { type: "subtitle", text: "予約パネルが、あなたの名前で、予約済み。", duration: 5 },
        { type: "objective", text: "予約パネルを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yoyaku", label: "予約パネルを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yoyaku" }, volume: 0.6 },
        { type: "subtitle", text: "忘れ物箱に、あなたの靴の片方。", duration: 5 },
        { type: "objective", text: "忘れ物箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "wasure", label: "忘れ物箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "wasure" }, volume: 0.6 },
        { type: "subtitle", text: "マイクが、自分から、ハウリングする。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "隣の部屋の曲が、止まる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どの部屋も無人。なのに、曲が、順番に流れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kr2-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たり、ルームの窓に、マイクを握り、歌う人影。口が、歌詞と、一致していない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kr2-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kr2-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kr2-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ルームの扉が開き、マイクの音量が最大になり、突き当たりの人影が、咆哮と共に駆け寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kr2-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kr2-hito2", visible: false },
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
        { type: "lights", group: "kr2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "非常口が、ハウリングの音と共に、塞がれる。廊下の灯りが、ミラーボールのように回る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kr2-hito2", visible: true },
        { type: "move", target: "kr2-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kr2-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kr2-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kr2-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カラオケ店の延長",
          text: "「延長しますか？」\n翌朝、清掃が入ると、予約表のあなたの部屋は、延長され続け、中から、マイクを持つ手の跡。",
        },
      ],
    })),
  ],
};
