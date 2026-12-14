import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「体重計の目盛り」の演出データ。
 * interact 連鎖、zone 発火、人影 tj-hito / tj-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keiryo-taijuu-okurimono-r2-30ns",
  title: "体重計の目盛り",
  intro: [
    "夜のアパートの脱衣所。",
    "換気扇の、低い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.0] },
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
        { type: "subtitle", text: "夜、帰宅後の、アパートの脱衣所。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "taiju", label: "体重計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "taiju" }, volume: 0.6 },
        { type: "subtitle", text: "針が、四十キロ、足された。ぬるい、水の、においがする。", duration: 5 },
        { type: "objective", text: "洗濯機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sentaku", label: "洗濯機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sentaku" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯機の中から、ごとん、と、重い音。回っていないのに、水音。", duration: 5 },
        { type: "objective", text: "洗面台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senmen", label: "洗面台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "senmen" }, volume: 0.6 },
        { type: "subtitle", text: "洗面台の鏡。曇りに、指で書いたような、数字。「六十八」。あなたの、体重。", duration: 5 },
        { type: "objective", text: "浴室の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yokushitsu", label: "浴室の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "yokushitsu" }, volume: 0.6 },
        { type: "subtitle", text: "浴室のガラスの向こう。人影が、ひとつ、増えた。ふたつ、立っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "針が、ゆっくり、右へ。誰も、乗っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tj-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "浴室の曇りガラスの向こうに、背の高い人影。体重計の方を、じっと、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tj-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tj-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tj-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "浴室の扉が開く。濡れた人影が、体重計の前に立つ。針が、振り切れる。「重いね、あなた」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tj-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tj-hito2", visible: false },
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
        { type: "lights", group: "tj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口のドアが、濡れて、すべる。体重計の針が、右へ、右へ、止まらない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tj-hito2", visible: true },
        { type: "move", target: "tj-hito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tj-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tj-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tj-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "体重計の目盛り",
          text: "「ふたり分、確かに、受け取りました」\n翌朝、体重計の針は、ゼロのまま。浴室の床に、びしょ濡れの足跡が、ふたり分。",
        },
      ],
    })),
  ],
};
