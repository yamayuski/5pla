import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「マリーナのヨットハーバー」の演出データ。
 * interact 連鎖、zone 発火、人影 yotto-h / yotto-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "marina-yacht-harbor-brjo",
  title: "マリーナのヨットハーバー",
  intro: [
    "霧のマリーナ。",
    "ロープの、軋む音。",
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
        { type: "subtitle", text: "霧の夜のマリーナ。係留ロープを、確認する。", duration: 5 },
        { type: "objective", text: "係留ロープを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rope", label: "係留ロープを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rope" }, volume: 0.6 },
        { type: "subtitle", text: "係留ロープが、一本、岸壁側へ、たるんでいる。誰かが、引っ張っている。重い。", duration: 5 },
        { type: "objective", text: "風向計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kazamuki", label: "風向計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kazamuki" }, volume: 0.6 },
        { type: "subtitle", text: "風向計が、風もないのに、回る。向いた先は、あなたの背中。", duration: 5 },
        { type: "objective", text: "救命浮環を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ukiwa2", label: "救命浮環を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ukiwa2" }, volume: 0.6 },
        { type: "subtitle", text: "救命浮環が、濡れている。浮環に、爪の跡。必死に、掴んだ、跡。", duration: 5 },
        { type: "objective", text: "ハーバー日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi2", label: "ハーバー日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nisshi2" }, volume: 0.6 },
        { type: "subtitle", text: "ハーバー日誌。今夜の入港記録。「艇数　不明　乗員　全員　船内」。", duration: 5 },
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
        { type: "subtitle", text: "霧笛が、一度、鳴る。港の外の、はずなのに、すぐ近くから。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yotto-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、霧の中を、ヨットの舳先に、立つ人影。ライフジャケットが、水を吸って、重そうに、垂れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yotto-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yotto-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yotto-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "霧の中から、無数のヨットが、窓に、突っ込む。ライフジャケットの人影が、船首から、こちらへ、飛び降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yotto-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yotto-h2", visible: false },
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
        { type: "lights", group: "mn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "霧が、濃くなる。係留されたヨットが、岸壁に、ずらりと、並び、道を、塞ぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yotto-h2", visible: true },
        { type: "move", target: "yotto-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yotto-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yotto-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yotto-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "マリーナのヨットハーバー",
          text: "「岸に、つかせて」\n翌朝、マリーナに、見知らぬヨットが、一艘、係留されていた。船内の灯りは、全て、点いたままだった。",
        },
      ],
    })),
  ],
};
