import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保育園のお昼寝部屋」の演出データ。
 * interact 連鎖、zone 発火、人影 kodomo7 / kodomo8、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoikuen-ohirune-gj4u",
  title: "保育園のお昼寝部屋",
  intro: [
    "閉園後の保育園のお昼寝室。",
    "遠くで、オルゴールの子守唄。",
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
        { type: "subtitle", text: "閉園後の保育園。お昼寝室を、片付ける。", duration: 5 },
        { type: "objective", text: "小さな布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon2", label: "小さな布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "futon2" }, volume: 0.6 },
        { type: "subtitle", text: "布団が、一枚、増えている。昨日の名札が、あなたの、名前。", duration: 5 },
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
        { type: "subtitle", text: "連絡帳の今日の欄に、「ずっと、おきてた」。書いたのは、あなた。", duration: 5 },
        { type: "objective", text: "おもちゃ箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "omocha", label: "おもちゃ箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "omocha" }, volume: 0.6 },
        { type: "subtitle", text: "おもちゃ箱の人形が、全部、あなたの方を、向いている。", duration: 5 },
        { type: "objective", text: "壁の時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei3", label: "壁の時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tokei3" }, volume: 0.6 },
        { type: "subtitle", text: "布団の膨らみから、小さな寝息。数えると、二十人分。", duration: 5 },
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
        { type: "subtitle", text: "壁の時計が、止まる。子守唄のオルゴールが、どこかで、鳴り出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo7", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "布団の列の、端の一枚。掛け布団の下の、小さな膨らみが、むくりと、起き上がる。顔は、まだ、枕に、埋めたまま。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo7", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo7", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kodomo8", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての布団が、一斉に、めくれる。寝ていた無数の小さな体が、一気に、起き上がって、あなたを、見る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kodomo8", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kodomo8", visible: false },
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
        { type: "lights", group: "ho", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "布団の列の向こうで、小さな足音が、ぺたぺたと、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ho", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kodomo8", visible: true },
        { type: "move", target: "kodomo8", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kodomo8", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo8" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo8" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保育園のお昼寝部屋",
          text: "「せんせい、まだ、ねてないの？」\n翌日、お昼寝室の布団は、一枚、多かった。一番端の布団には、あなたの、小さな寝顔が、写っていた。",
        },
      ],
    })),
  ],
};
