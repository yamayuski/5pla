import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「終電後の駅前交番」の演出データ。
 * interact 連鎖、zone 発火、人影 kouban-hito / kouban-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ichigo-ten-sagi-p9ve-tv8t",
  title: "終電後の駅前交番",
  intro: [
    "終電後の交番。",
    "遠くで、踏切の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "終電後の交番。拾得物を、整理する。", duration: 5 },
        { type: "objective", text: "拾得物台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "daichou", label: "拾得物台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "daichou" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の「落とし主」の欄。三行目から、すべて、あなたの筆跡で、あなたの名前。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kasa", label: "傘立てを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kasa" }, volume: 0.6 },
        { type: "subtitle", text: "傘立ての傘が、すべて、濡れている。外は、晴れていた。", duration: 5 },
        { type: "objective", text: "机の電話を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denwa", label: "机の電話を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "denwa" }, volume: 0.6 },
        { type: "subtitle", text: "机の電話が鳴る。「落とし物です。取りに来て下さい」と、自分の声。", duration: 5 },
        { type: "objective", text: "遺失物棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tana", label: "遺失物棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tana" }, volume: 0.6 },
        { type: "subtitle", text: "遺失物棚の、あなたの鞄。中身は、まだ、持ち歩いているもの、そのまま。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ホームの、発車ベルが、遠くで、鳴った。終電は、もう、出たはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kouban-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、街灯の下。制服の人影が、交番の方を向いて、敬礼したまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kouban-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kouban-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kouban-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓ガラスが、内側へ、割れる。敬礼の腕が、だらりと伸び、顔のない帽子が、あなたの鼻先まで、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kouban-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kouban-hito2", visible: false },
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
        { type: "lights", group: "kb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "交番の戸に、外から、鍵がかかる。窓の外に、制服の影が、一人、また一人と、並ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kouban-hito2", visible: true },
        { type: "move", target: "kouban-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kouban-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouban-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouban-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "終電後の駅前交番",
          text: "「おとしもの、ですよ」\n翌朝、交番の遺失物棚に、持ち主不明の、あなたの靴が、そろえて置かれていた。",
        },
      ],
    })),
  ],
};
