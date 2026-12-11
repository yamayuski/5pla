import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「消防署の夜間待機」の演出データ。
 * interact 連鎖、zone 発火、人影 taiin / taiin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shouboushi-yakan-honbu-5gor",
  title: "消防署の夜間待機",
  intro: [
    "夜の消防署。",
    "遠くで、無線の雑音。",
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
        { type: "subtitle", text: "夜間待機の消防署。出動指令を、待つ。", duration: 5 },
        { type: "objective", text: "指令スピーカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "speakerF", label: "指令スピーカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "speakerF" }, volume: 0.6 },
        { type: "subtitle", text: "スピーカーが、「出動、場所、ここ」。続けて、あなたの、名前を、呼ぶ。", duration: 5 },
        { type: "objective", text: "防火服を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bouka", label: "防火服を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bouka" }, volume: 0.6 },
        { type: "subtitle", text: "防火服が、一着、焦げている。内側が、まだ、熱い。", duration: 5 },
        { type: "objective", text: "仮眠ベッドを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bedF", label: "仮眠ベッドを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bedF" }, volume: 0.6 },
        { type: "subtitle", text: "仮眠ベッドに、煤の人型。重みで、凹んでいる。", duration: 5 },
        { type: "objective", text: "消防車を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shoubou", label: "消防車を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shoubou" }, volume: 0.6 },
        { type: "subtitle", text: "消防車のランプが、点灯。運転席に、誰かが、座っている。", duration: 5 },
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
        { type: "subtitle", text: "署内に、ブザーが、一度だけ、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taiin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "消防車の脇に、防火服の人影。ヘルメットの下は、黒く、煤けている。無言で、あなたの方に、ホースを、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taiin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taiin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "taiin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのサイレンが、鳴り響く。消防車の中から、煤だらけの隊員が、無数に、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "taiin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "taiin2", visible: false },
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
        { type: "lights", group: "sb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "署内に、煙の匂い。出口の扉の隙間から、煙が、流れ込む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "taiin2", visible: true },
        { type: "move", target: "taiin2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "taiin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taiin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taiin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "消防署の夜間待機",
          text: "「出動、完了」\n翌朝、消防署の出動記録に、署内の火災が、一件、記録されていた。要救助者の欄に、あなたの名前があった。",
        },
      ],
    })),
  ],
};
