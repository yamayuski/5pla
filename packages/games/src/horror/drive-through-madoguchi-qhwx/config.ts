import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ドライブスルーの窓口」の演出データ。
 * interact 連鎖、zone 発火、人影 tenin / tenin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "drive-through-madoguchi-qhwx",
  title: "ドライブスルーの窓口",
  intro: [
    "深夜のドライブスルー。",
    "遠くで、油の跳ねる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "深夜のドライブスルー。窓口で、受け取りを待つ。", duration: 5 },
        { type: "objective", text: "注文スピーカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "supika", label: "注文スピーカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "supika" }, volume: 0.6 },
        { type: "subtitle", text: "スピーカーが、復唱する。「お客様の、お名前と、ご住所を」。全て、正確。", duration: 5 },
        { type: "objective", text: "受け渡し窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mado3", label: "受け渡し窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado3" }, volume: 0.6 },
        { type: "subtitle", text: "受け渡し窓の向こうで、紙袋が、一つ、ひとりでに、倒れる。", duration: 5 },
        { type: "objective", text: "紙袋の山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kamibukuro", label: "紙袋の山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kamibukuro" }, volume: 0.6 },
        { type: "subtitle", text: "紙袋の山。全て、レシートが、付いている。お客様の欄に、あなたの名前。", duration: 5 },
        { type: "objective", text: "メニュー板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "menuban", label: "メニュー板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "menuban" }, volume: 0.6 },
        { type: "subtitle", text: "メニュー板に、新しい品。「お客様　一名様」。値段は、空欄。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "スピーカーが、ザザ、と鳴る。「ご注文を、どうぞ」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tenin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の奥に、制服の店員。笑顔のまま、ずっと、紙袋に、何かを、詰め続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tenin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tenin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tenin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が、割れる。笑顔の店員が、窓枠から、身を乗り出し、あなたの首へ、紙袋を、被せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tenin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tenin2", visible: false },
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
        { type: "lights", group: "dt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窓が、ゆっくり、開く。「お持ち帰りですか？」。出口が、ぴたりと、閉じる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tenin2", visible: true },
        { type: "move", target: "tenin2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tenin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ドライブスルーの窓口",
          text: "「ご注文は、以上でよろしいですか」\n翌朝、ドライブスルーの窓口の紙袋に、レシートが入っていた。品名は、「あなた」。お買い上げ、一点。",
        },
      ],
    })),
  ],
};
