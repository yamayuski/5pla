import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「美容院のシャンプー台」の演出データ。
 * interact 連鎖、zone 発火、人影 by-hito / by-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "biyoin-shanpoodai-meiso-k6r-ehe4",
  title: "美容院のシャンプー台",
  intro: [
    "閉店間際の美容院。",
    "ドライヤーの、遠い音。",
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
        { type: "subtitle", text: "閉店間際の美容院。シャンプーの順番待ち。", duration: 5 },
        { type: "objective", text: "シャンプー台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shanpuu", label: "シャンプー台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shanpuu" }, volume: 0.6 },
        { type: "subtitle", text: "お湯の音が、右にも、ある。あなたの隣の席の、誰かの髪を、洗っている音。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagami", label: "鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の中では、あなたの後ろに、もう一人、立っている。振り向くと、いない。", duration: 5 },
        { type: "objective", text: "シャワーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sharaa", label: "シャワーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "sharaa" }, volume: 0.6 },
        { type: "subtitle", text: "タオルが、濡れている。髪の毛が、からみつく。長い、白髪。", duration: 5 },
        { type: "objective", text: "タオルを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "towel", label: "タオルを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "towel" }, volume: 0.6 },
        { type: "subtitle", text: "「かゆいところ、ないですか」背後の声が、ささやく。声が、二重に、重なる。", duration: 5 },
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
        { type: "subtitle", text: "シャワーの音が、止まらない。誰も、流していない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "by-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鏡の中だけに映る、エプロン姿の人影。手に、ハサミ。こちらを向かず、鏡の中のあなたの、後ろ髪を、梳かしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "by-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "by-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "by-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鏡の中の人影が、鏡を、すり抜ける。ハサミを開き、あなたの首筋に、そっと、当てる。「切りそろえますね」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "by-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "by-hito2", visible: false },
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
        { type: "lights", group: "by", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "店の入口のブラインドが、降りる。鏡が、すべて、曇る。曇った鏡に、指で、文字。「そのまま」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "by", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "by-hito2", visible: true },
        { type: "move", target: "by-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "by-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "by-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "by-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "美容院のシャンプー台",
          text: "「はい、おわりましたよ。目、開けて」\n翌朝、美容院の床に、あなたの髪と、同じ色の髪の束。ハサミは、一度も、使われていなかった。",
        },
      ],
    })),
  ],
};
