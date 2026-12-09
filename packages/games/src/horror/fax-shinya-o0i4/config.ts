import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「深夜のファックス受信」の演出データ。
 * ファックス fax / 受信トレイ tray / コピー機 copier の interact 連鎖、人影 worker / sender、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fax-shinya-o0i4",
  title: "深夜のファックス受信",
  intro: [
    "残業中の事務所。",
    "ファックスの緑のランプだけが、点滅している。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "残業中の事務所。隣の部署の、ファックスが、勝手に、鳴り出した。", duration: 5 },
        { type: "objective", text: "ファックスを確かめる" },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "fax", label: "ファックスを確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "fax" }, volume: 0.6 },
        { type: "subtitle", text: "ガー、ガー。吐き出された紙は、このフロアの、平面図。入口の位置まで。", duration: 5 },
        { type: "objective", text: "受信トレイを見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tray", label: "受信トレイを見る", maxDistance: 3 },
      requires: ["f1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tray" }, volume: 0.5 },
        { type: "subtitle", text: "次の紙。平面図に、赤い点。あなたの立っている、まさに、この場所。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "worker", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓際の席に、同僚の背中。キーボードを、叩いている。音は、ファックスと、同じリズム。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "worker", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "worker", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "copier", label: "コピー機を確かめる", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "copier" }, volume: 0.7 },
        { type: "subtitle", text: "コピー機の蓋が開いている。ガラス面に、手形。その下から、光が、走った。出てきた紙は、あなたの顔の、コピー。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "sender", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "仕切りの向こうに、背の高い人影。赤い点の位置を、指さしている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "sender", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "sender", visible: false },
        { type: "sound", sound: "static", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "jimusho", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全部の複合機が、一斉に、受信を始めた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jimusho", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sender", visible: true },
        { type: "move", target: "sender", to: [-2.5, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sender", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sender" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sender" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "深夜のファックス受信",
          text: "「送信、完了」\n翌朝、複合機の送信履歴には、あなたの席の番号宛てに、昨夜、誰にも見られず、一件だけ、記録されていた。",
        },
      ],
    })),
  ],
};
