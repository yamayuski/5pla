import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山の中継局の保守」の演出データ。
 * interact 連鎖、zone 発火、人影 denpa-hito / denpa-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "denpa-chuukei-kyoku-hoshu-o4s0",
  title: "山の中継局の保守",
  intro: [
    "山頂の機械室。",
    "機械の唸り。",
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
        { type: "subtitle", text: "山頂の中継局。深夜点検をする。", duration: 5 },
        { type: "objective", text: "送信機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sousin", label: "送信機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "sousin" }, volume: 0.6 },
        { type: "subtitle", text: "送信機のログ。受信　麓　一件。発信元は、あなたの自宅の、番号。", duration: 5 },
        { type: "objective", text: "ラックを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "rack", label: "ラックを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "rack" }, volume: 0.6 },
        { type: "subtitle", text: "ラックの機器の、ランプが、一つずつ、あなたの名前の、モールス。", duration: 5 },
        { type: "objective", text: "非常灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hijou", label: "非常灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hijou" }, volume: 0.6 },
        { type: "subtitle", text: "非常灯が、赤く、点滅。点滅のたび、窓の外の、鉄塔の影が、一本、増える。", duration: 5 },
        { type: "objective", text: "日報を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nippou", label: "日報を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nippou" }, volume: 0.6 },
        { type: "subtitle", text: "日報の最後の行。「本日　受信　あなたの声　二十四時間」。", duration: 5 },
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
        { type: "subtitle", text: "機械が、一斉に、唸る。出力が、勝手に、跳ね上がった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "denpa-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "機材の影に、人影。耳に、手を当てて、何かを、聞いている。ヘッドホンの線が、床に、ずっと、伸びている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "denpa-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "denpa-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "denpa-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全機器の画面が、一斉に、砂嵐。人影が、あなたの耳元で、麓の家の、あなたの家族の声で、笑う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "denpa-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "denpa-hito2", visible: false },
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
        { type: "lights", group: "dc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "機械室の扉に、電子ロック。スピーカーから、あなたの声が、延々と、流れる。「たすけて、たすけて」。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "denpa-hito2", visible: true },
        { type: "move", target: "denpa-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "denpa-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "denpa-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "denpa-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山の中継局の保守",
          text: "「きこえて、います」\n翌朝、麓の家のテレビ全部に、あなたの声の、砂嵐が、一日中、流れていた。",
        },
      ],
    })),
  ],
};
