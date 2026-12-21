import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「プリクラ、最後の一枚」の演出データ。
 * プリクラ機 booth（二度撮影）/ 取り出し口 slot / クレーン crane / メダル機 medal の interact 連鎖、人影 girl / extra、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "purikura-booth-want",
  title: "プリクラ、最後の一枚",
  intro: [
    "閉店間際のゲームセンター。",
    "電子音が、ひとつずつ、消えていく。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.08, 0.04, 0.1], density: 0.012 },
  ambient: { intensity: 0.3, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "閉店間際のゲームセンター。人は、もう、いない。プリクラ機の画面だけが、光っている。", duration: 5 },
        { type: "objective", text: "プリクラ機に近づく" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "booth", label: "プリクラ機で撮る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "booth" }, volume: 0.7 },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "三、二、一。フラッシュ。画面の写真には、あなたの後ろに、人影が、一人。", duration: 5 },
        { type: "objective", text: "取り出し口を見る" },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "slot", label: "取り出し口を見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "slot" }, volume: 0.5 },
        { type: "subtitle", text: "シールが、出てきた。背景に、二人。あなたと、肩を、組んでいる。", duration: 5 },
        { type: "objective", text: "もう一度撮る" },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "booth", label: "もう一度撮る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "booth" }, volume: 0.7 },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "フラッシュ。画面の中の人数が、四人に、増えた。全員、こちらを、見ていない。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "girl", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "クレーンゲームの陰に、制服の影。ぬいぐるみを、掴んだまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "girl", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "girl", visible: false },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "crane", label: "クレーンを見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "crane" }, volume: 0.6 },
        { type: "subtitle", text: "アームが、ひとりでに、動く。景品の位置に、あなたの、鞄と、同じ、ぬいぐるみ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "medal", label: "メダル機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "medal" }, volume: 0.8 },
        { type: "subtitle", text: "メダルが、ざらざらと、あふれる。全部、こちらの、顔が、刻印されている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "e1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "extra", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "プリクラ機のカーテンの内側に、人影。画面の中の、四人目と、同じ、シルエット。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "e1-gone",
      when: { type: "lookAway", target: "extra", minAngleDeg: 70 },
      requires: ["e1"],
      actions: [
        { type: "visible", target: "extra", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "gcenter", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全部の筐体が、一斉に、フラッシュした。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gcenter", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "extra", visible: true },
        { type: "move", target: "extra", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "extra", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "extra" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "extra" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "プリクラ、最後の一枚",
          text: "「はい、チーズ」\n翌朝、取り出し口には、シールが一枚。あなたが、振り向いた、一瞬の顔のアップだった。",
        },
      ],
    })),
  ],
};
