import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「社員食堂の食券機」の演出データ。
 * interact 連鎖、zone 発火、人影 sk-hito / sk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokudo-c-om06",
  title: "社員食堂の食券機",
  intro: [
    "深夜の社員食堂。",
    "冷蔵ケースの唸り、換気扇の音。",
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
        { type: "subtitle", text: "残業の夜食。人のいない社員食堂に、降りる。", duration: 5 },
        { type: "objective", text: "食券機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kenbaiki", label: "食券機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "kenbaiki" }, volume: 0.6 },
        { type: "subtitle", text: "食券機が、ぴっと、勝手に、鳴る。", duration: 5 },
        { type: "objective", text: "配膳口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haizen", label: "配膳口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "haizen" }, volume: 0.6 },
        { type: "subtitle", text: "配膳口の奥で、鍋の蓋が、鳴る。", duration: 5 },
        { type: "objective", text: "長テーブルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "table", label: "長テーブルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "table" }, volume: 0.6 },
        { type: "subtitle", text: "長テーブルの椅子が、一つ、引かれる。", duration: 5 },
        { type: "objective", text: "返却口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "henkyaku", label: "返却口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "henkyaku" }, volume: 0.6 },
        { type: "subtitle", text: "返却口を、食器が、滑って、くる。", duration: 5 },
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
        { type: "subtitle", text: "食券機の「本日の定食」。写真は、あなたの顔。値段は、「あなたの時間」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "食堂の奥。割烹着の人影が、配膳口の向こうで、お玉を、持ったまま、あなたの食券を、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "配膳口のシャッターが、跳ね上がり、割烹着の人影が、湯気の中から、顔を突き出して、あなたに、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sk-hito2", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "搬入口が、施錠される。食堂の照明が、配膳口の側から、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sk-hito2", visible: true },
        { type: "move", target: "sk-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "社員食堂の食券機",
          text: "「食券、確かに」\n翌朝、食堂の長テーブルに、あなたの分の定食が、冷めて、残っている。",
        },
      ],
    })),
  ],
};
