import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「黄色い旗の通学路」の演出データ。
 * interact 連鎖、zone 発火、人影 tg-hito / tg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuugakuro-kiiroihata-m6-nfh2",
  title: "黄色い旗の通学路",
  intro: [
    "夕暮れの通学路。",
    "遠くで、下校の放送。",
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
        { type: "subtitle", text: "夕暮れ。久しぶりに、子どもの頃の通学路を、歩く。", duration: 5 },
        { type: "objective", text: "黄色い旗を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hata", label: "黄色い旗を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hata" }, volume: 0.6 },
        { type: "subtitle", text: "旗が、また、一本、消える。立っていた穴に、小さな手形。", duration: 5 },
        { type: "objective", text: "横断歩道を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "oudan", label: "横断歩道を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "oudan" }, volume: 0.6 },
        { type: "subtitle", text: "カーブミラー。映る道に、あなたの後ろを、歩く、小さな影が、ひとつ。", duration: 5 },
        { type: "objective", text: "カーブミラーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mirror", label: "カーブミラーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の「不審者情報」。人相書きが、あなたに、似ている。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "横断歩道の白線が、一本、足りない。渡ると、足元で、軋む音。", duration: 5 },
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
        { type: "subtitle", text: "黄色い旗が、一本、足りない。さっきまで、並んでいた、はずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通学路の先、ランドセルの小さな人影。顔が、真後ろを向いたまま、歩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小さな人影が、驚くほどの速さで駆けてくる。ランドセルの蓋が、開き、中は、黒い口。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tg-hito2", visible: false },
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
        { type: "lights", group: "tg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "道の先の家が、扉を閉ざす。夕焼けが、突然、暗転。残る旗が、すべて、倒れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tg-hito2", visible: true },
        { type: "move", target: "tg-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "黄色い旗の通学路",
          text: "「いっしょに、かえろう」\n翌朝、通学路の旗は、すべて、元通り。一本だけ、旗の根元に、あなたの、ランドセルが、立てかけられていた。",
        },
      ],
    })),
  ],
};
