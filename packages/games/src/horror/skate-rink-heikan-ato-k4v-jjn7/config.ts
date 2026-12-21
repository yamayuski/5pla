import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「スケートリンクの閉館後」の演出データ。
 * interact 連鎖、zone 発火、人影 sr-hito / sr-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "skate-rink-heikan-ato-k4v-jjn7",
  title: "スケートリンクの閉館後",
  intro: [
    "閉館後のリンク。",
    "冷却機の、低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "閉館後のスケートリンク。忘れ物の確認。", duration: 5 },
        { type: "objective", text: "リンクの氷を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koori", label: "リンクの氷を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "koori" }, volume: 0.6 },
        { type: "subtitle", text: "氷に、刃の跡。大きな、円。その中心に、ちょうど、あなたが立っている。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bench", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bench" }, volume: 0.6 },
        { type: "subtitle", text: "貸靴のブレード。濡れている。ひとつだけ、白い糸が、からんでいる。", duration: 5 },
        { type: "objective", text: "整氷車を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "seihyou", label: "整氷車を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seihyou" }, volume: 0.6 },
        { type: "subtitle", text: "整氷車のライトが、ひとりでに、点く。氷の下に、白い手の、影。", duration: 5 },
        { type: "objective", text: "貸靴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kashigutsu", label: "貸靴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kashigutsu" }, volume: 0.6 },
        { type: "subtitle", text: "氷の下の人影。数が、さっきより、増えている。全員、上を、向いている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "しゃり、しゃり。氷の上を、刃が走る音。誰も、いない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sr-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "リンクの端、背を向けて滑る人影。同じ円を、ずっと、描いている。氷の上に、足跡も、刃の跡も、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sr-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sr-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sr-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "人影が、一瞬で、距離を詰める。氷が割れる音。足もとの氷に、顔が、びっしり、並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sr-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sr-hito2", visible: false },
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
        { type: "lights", group: "sr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "リンクの出入口のゲートが、凍りつく。氷の表面に、ぴしり、と、あなたの足もとまで、ひびが走る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sr-hito2", visible: true },
        { type: "move", target: "sr-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sr-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sr-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sr-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "スケートリンクの閉館後",
          text: "「滑れ」\n翌朝、リンクの氷は、きれいに、整氷されていた。氷の下に、新しい人影が、ひとつ。あなたの靴を、はいていた。",
        },
      ],
    })),
  ],
};
