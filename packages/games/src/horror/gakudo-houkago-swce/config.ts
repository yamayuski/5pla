import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「学童保育室の最後の一人」の演出データ。
 * interact 連鎖、zone 発火、人影 gakudo-kodomo / gakudo-kodomo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakudo-houkago-swce",
  title: "学童保育室の最後の一人",
  intro: [
    "夕暮れの保育室。",
    "時計の秒針の、音。",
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
        { type: "subtitle", text: "夕暮れの保育室。お迎えの名簿を、見る。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meibo", label: "名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の人数は、七人。部屋に、座っている影は、八人。", duration: 5 },
        { type: "objective", text: "連絡帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "renraku", label: "連絡帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "renraku" }, volume: 0.6 },
        { type: "subtitle", text: "連絡帳の今日の欄。「ずっと、待っています」。筆跡は、子供のもの。", duration: 5 },
        { type: "objective", text: "時計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tokei", label: "時計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "時計が、六時の手前で、止まる。壁の影だけが、動いている。", duration: 5 },
        { type: "objective", text: "おもちゃ箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "omocha", label: "おもちゃ箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "omocha" }, volume: 0.6 },
        { type: "subtitle", text: "おもちゃ箱の蓋が、ことり、と、開く。中は、空っぽで、冷たい。", duration: 5 },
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
        { type: "subtitle", text: "積み木の崩れる、からん、という音。誰も、触っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gakudo-kodomo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅、おもちゃ箱の前に、背を向けて座る子供。ずっと、何かを、積み木のように、重ねている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gakudo-kodomo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gakudo-kodomo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gakudo-kodomo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "子供が、ゆっくり、振り向く。顔が、のっぺりと、白い。積み木が、全て、小さな骨だったと、わかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gakudo-kodomo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gakudo-kodomo2", visible: false },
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
        { type: "lights", group: "gh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窓の外が、一瞬で、暗くなる。ドアの磨りガラスに、小さな手形が、びっしり。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gakudo-kodomo2", visible: true },
        { type: "move", target: "gakudo-kodomo2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gakudo-kodomo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakudo-kodomo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakudo-kodomo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "学童保育室の最後の一人",
          text: "「まだ、かえれない」\n翌朝、保育室の名簿の最後に、読めない名前が、一行、増えていた。",
        },
      ],
    })),
  ],
};
