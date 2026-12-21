import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「管制塔の最終便」の演出データ。
 * レーダー radar → nisshi → musen4 → rwlight の interact 連鎖、zone 発火の轟音、人影 haikan / kanseikan、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kansei-tower-n528",
  title: "管制塔の最終便",
  intro: [
    "最終便が出たあとの管制塔。",
    "遠くで、エンジン音が、消えていく。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.02, 0.03, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "最終便が出たあとの管制塔。日誌を、閉じる。", duration: 5 },
        { type: "objective", text: "レーダーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "radar", label: "レーダーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radar" }, volume: 0.6 },
        { type: "subtitle", text: "レーダーに、識別のない輝点。高度ゼロへ、まっすぐ、降下している。", duration: 5 },
        { type: "objective", text: "日誌を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nisshi", label: "日誌を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の最終行。「着陸許可、未発出」。筆跡は、あなた。時刻は、明日。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen4", label: "無線を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen4" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、機長の声。「滑走路、確認した。そこに、人がいる」。窓の下の、あなたのことだ。", duration: 5 },
        { type: "objective", text: "滑走路灯の操作盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rwlight", label: "滑走路灯の操作盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rwlight" }, volume: 0.6 },
        { type: "subtitle", text: "滑走路灯が、一本ずつ、消える。この塔へ向かう、一本道だけが、残る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外から、エンジンの轟音。塔の窓ガラスが、細かく、震える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haikan", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラス窓の向こう、誘導路の端に、誘導員が立つ。誘導灯を、頭上で振っているが、機体は、どこにもない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haikan", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haikan", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanseikan", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "管制室の奥の暗がりから、ヘッドセットをつけた、前任の管制官。口だけが、「ライン・アップ」を、繰り返す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanseikan", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanseikan", visible: false },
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
        { type: "lights", group: "kt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "闇の奥から、「ライン・アップ」の声が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanseikan", visible: true },
        { type: "move", target: "kanseikan", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanseikan", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanseikan" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanseikan" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "管制塔の最終便",
          text: "「着陸、許可」\n翌朝、滑走路の端で、あなたの管制官ヘッドセットが、見つかった。レーダーの履歴には、塔に着陸した機影が、一つ、残っていた。",
        },
      ],
    })),
  ],
};
