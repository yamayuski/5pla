import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「遺失物取扱所の保管棚」の演出データ。
 * interact 連鎖、zone 発火、人影 ishitsu-hito / ishitsu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ishitsubutsu-toriatsukai-f3nz-235n",
  title: "遺失物取扱所の保管棚",
  intro: [
    "終電後の遺失物取扱所。",
    "時計の秒針の音。",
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
        { type: "subtitle", text: "終電後の取扱所。台帳を、照合する。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kasa", label: "傘立てを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kasa" }, volume: 0.6 },
        { type: "subtitle", text: "傘立ての傘が、一本、濡れている。持ち手に、あなたの、名札。", duration: 5 },
        { type: "objective", text: "鞄の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kaban", label: "鞄の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaban" }, volume: 0.6 },
        { type: "subtitle", text: "鞄の棚に、見覚えのある、鞄。中身は、さっきまで、あなたが持っていた物。", duration: 5 },
        { type: "objective", text: "受取票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "uketori", label: "受取票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "uketori" }, volume: 0.6 },
        { type: "subtitle", text: "受取票の氏名欄に、あなたの名前。拾得日は、明日。", duration: 5 },
        { type: "objective", text: "時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei", label: "時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "壁の時計が、一時間、遅れている。針が、逆に、進み始める。", duration: 5 },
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
        { type: "subtitle", text: "棚の奥で、ことり、と、何かが落ちた。拾得物が、増える音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ishitsu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の列の陰、コート姿の人影。棚の鞄を、ひとつずつ、撫でては、あなたの方を、見る。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ishitsu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ishitsu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ishitsu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の持ち物が、すべて、ひとりでに、落ちる。人影が、あなたの顔を、持ち物として、拾い上げる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ishitsu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ishitsu-hito2", visible: false },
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
        { type: "lights", group: "is", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "取扱所のシャッターが、半分、降りる。棚の持ち物が、すべて、あなたの物に、入れ替わっている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "is", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ishitsu-hito2", visible: true },
        { type: "move", target: "ishitsu-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ishitsu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ishitsu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ishitsu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "遺失物取扱所の保管棚",
          text: "「お忘れ物、ですよ」\n翌朝、遺失物台帳の最後の行。拾得物、人一名。持ち主の現れる、見込みなし。",
        },
      ],
    })),
  ],
};
