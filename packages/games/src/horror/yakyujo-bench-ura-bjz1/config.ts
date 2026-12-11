import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ナイター後のベンチ裏」の演出データ。
 * interact 連鎖、zone 発火、人影 senshu / senshu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakyujo-bench-ura-bjz1",
  title: "ナイター後のベンチ裏",
  intro: [
    "ナイター後の球場。",
    "遠くで、風に旗が鳴る。",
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
        { type: "subtitle", text: "ナイター後の球場。ベンチ裏の、忘れ物を確認する。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "locker4", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "locker4" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーの名札に、背番号なしの、空欄。中に、あなたの体に合う、ユニフォームが、かかっている。", duration: 5 },
        { type: "objective", text: "バット立てを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bat", label: "バット立てを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bat" }, volume: 0.6 },
        { type: "subtitle", text: "バット立ての、バットが、一本、濡れている。持ち手に、爪の跡。", duration: 5 },
        { type: "objective", text: "スコアボードを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "score", label: "スコアボードを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "score" }, volume: 0.6 },
        { type: "subtitle", text: "スコアボードの表示。「ホーム　〇」「ビジター　あなた」。九回裏、二死。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bench4", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bench4" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの誰も座っていない席が、一つずつ、凹む。人数が、増えていく。", duration: 5 },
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
        { type: "subtitle", text: "グラウンドから、ぱしん、という捕球音。審判の声はない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "senshu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "グラウンドへの通路に、ユニフォームの人影。背番号は、なし。ボールを、一つずつ、あなたの方へ、転がしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "senshu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "senshu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "senshu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "スコアボードに、ゼロが並ぶ。ベンチの全員が、無言で立ち上がり、あなたを、見る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "senshu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "senshu2", visible: false },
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
        { type: "lights", group: "yb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "グラウンドの照明が、全て落ちる。出口の通路の先で、捕球音が、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "senshu2", visible: true },
        { type: "move", target: "senshu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "senshu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "senshu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "senshu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ナイター後のベンチ裏",
          text: "「プレイボール」\n翌朝、スコアボードの九回裏に、あなたの名前が、残っていた。試合は、まだ、終わっていなかった。",
        },
      ],
    })),
  ],
};
