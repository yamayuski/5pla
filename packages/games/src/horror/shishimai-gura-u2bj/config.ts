import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「獅子舞の面を仕舞う蔵」の演出データ。
 * interact 連鎖、zone 発火、人影 shishi-hito / shishi-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shishimai-gura-u2bj",
  title: "獅子舞の面を仕舞う蔵",
  intro: [
    "祭りの翌日の蔵。",
    "どこかで、笛の音。",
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
        { type: "subtitle", text: "祭りの翌日。蔵で、獅子頭を、仕舞う。", duration: 5 },
        { type: "objective", text: "獅子頭の棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shishi", label: "獅子頭の棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shishi" }, volume: 0.6 },
        { type: "subtitle", text: "帳面の舞い手の名前が、一人、多い。筆跡は、あなたの、祖父。亡くなって、十年。", duration: 5 },
        { type: "objective", text: "胴幕の箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dohmaku", label: "胴幕の箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dohmaku" }, volume: 0.6 },
        { type: "subtitle", text: "棚の獅子頭が、全て、扉の方を、向いている。昨日は、全て、前を、向いていた。", duration: 5 },
        { type: "objective", text: "笛と太鼓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fue", label: "笛と太鼓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "fue" }, volume: 0.6 },
        { type: "subtitle", text: "太鼓が、ひとりでに、ど、ど、と、鳴る。叩いているのは、蔵の、天井。", duration: 5 },
        { type: "objective", text: "祭礼の帳面を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sairei", label: "祭礼の帳面を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sairei" }, volume: 0.6 },
        { type: "subtitle", text: "胴幕の箱の蓋が、少し開く。中から、獅子の毛と、人の髪が、混じって、のぞく。", duration: 5 },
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
        { type: "subtitle", text: "獅子頭を、棚に置く。その瞬間、頭の中で、ぱくん、と、顎が、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shishi-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蔵の隅、獅子頭を、被った人影が、うずくまっている。頭だけが、ゆっくり、あなたの方へ、回る。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shishi-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shishi-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shishi-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の獅子頭が、一斉に、口を開く。全ての口が、がちん、がちん、と、噛み鳴らし、飛びかかってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shishi-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shishi-hito2", visible: false },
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
        { type: "lights", group: "sm3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "蔵の扉が、重い音と共に、閉ざされる。全ての獅子頭が、ゆっくり、あなたを、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sm3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shishi-hito2", visible: true },
        { type: "move", target: "shishi-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shishi-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shishi-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shishi-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "獅子舞の面を仕舞う蔵",
          text: "「あたま、かじるよ」\n翌朝、蔵の獅子頭の一つに、真新しい歯形が、ついていた。人の頭の、大きさだった。",
        },
      ],
    })),
  ],
};
