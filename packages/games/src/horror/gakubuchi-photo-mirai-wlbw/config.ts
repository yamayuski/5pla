import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「写真館の現像」の演出データ。
 * interact 連鎖、zone 発火、人影 shashinshi / shashinshi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakubuchi-photo-mirai-wlbw",
  title: "写真館の現像",
  intro: [
    "夜の写真館。",
    "遠くで、シャッターの音。",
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
        { type: "subtitle", text: "夜の写真館。暗室の現像を、手伝う。", duration: 5 },
        { type: "objective", text: "現像液のバットを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "batto", label: "現像液のバットを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "batto" }, volume: 0.6 },
        { type: "subtitle", text: "浮かんできた写真。あなたが、暗室の中で、立っている。背後に、もう一人。", duration: 5 },
        { type: "objective", text: "引き伸ばし機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hikinobashi", label: "引き伸ばし機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hikinobashi" }, volume: 0.6 },
        { type: "subtitle", text: "引き伸ばし機が、勝手に、点灯する。壁に、あなたの背中が、拡大される。", duration: 5 },
        { type: "objective", text: "吊るした写真を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shashin", label: "吊るした写真を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shashin" }, volume: 0.6 },
        { type: "subtitle", text: "吊るした写真が、一枚ずつ、増える。全て、今夜の、あなた。", duration: 5 },
        { type: "objective", text: "安全灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "anshitsu", label: "安全灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "anshitsu" }, volume: 0.6 },
        { type: "subtitle", text: "安全灯が、赤く、点滅する。点滅の間に、写真の人影が、近づく。", duration: 5 },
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
        { type: "subtitle", text: "現像液が、ぴちゃり、と、揺れた。誰も、触れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shashinshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗室の奥に、白手袋の写真家。写真を、一枚ずつ、吊るし、あなたの背後を、撮影している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shashinshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shashinshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shashinshi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての写真が、フラッシュのように、一斉に、白く光る。写真家が、カメラを、突き出して迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shashinshi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shashinshi2", visible: false },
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
        { type: "lights", group: "pm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗室の扉の隙間から、光が、漏れる。開ければ、写真が、全て、感光する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shashinshi2", visible: true },
        { type: "move", target: "shashinshi2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shashinshi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashinshi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashinshi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "写真館の現像",
          text: "「はい、チーズ」\n翌朝、写真館のショーウィンドウに、あなたの遺影が、飾られていた。",
        },
      ],
    })),
  ],
};
