import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「卒業アルバム撮影の暗室」の演出データ。
 * interact 連鎖、zone 発火、人影 seito / seito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kinen-shashin-c75k",
  title: "卒業アルバム撮影の暗室",
  intro: [
    "赤い安全灯の暗室。",
    "遠くで、水の滴る音。",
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
        { type: "subtitle", text: "校舎裏の暗室。卒業写真を、現像する。", duration: 5 },
        { type: "objective", text: "現像液を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "genzo", label: "現像液を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "genzo" }, volume: 0.6 },
        { type: "subtitle", text: "現像液の中で、印画紙が、ゆっくり、浮かぶ。写っているのは、今の、暗室の、あなたの背中。", duration: 5 },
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
        { type: "subtitle", text: "引き伸ばし機のレンズの中に、人の目。まばたきをしている。", duration: 5 },
        { type: "objective", text: "集合写真を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shashin5", label: "集合写真を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shashin5" }, volume: 0.6 },
        { type: "subtitle", text: "集合写真の人数が、数えるたび、一人ずつ、増える。後列の端に、こちらを向く、知らない顔。", duration: 5 },
        { type: "objective", text: "乾燥ロープを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rope", label: "乾燥ロープを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "rope" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥ロープの写真が、全て、あなたの寝顔に、変わる。撮ったのは、誰。", duration: 5 },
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
        { type: "subtitle", text: "安全灯の赤が、一度、揺らぐ。廊下で、誰かの、上履きの音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "乾燥ロープの写真の向こうに、制服の生徒が、一人。顔の部分だけ、現像されていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ロープの写真の全てが、一斉に、はためく。写っていた人影が、暗室の床に、次々、降り立つ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito2", visible: false },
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
        { type: "lights", group: "ks2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗室の扉の隙間から、フラッシュが、一度、白く光る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito2", visible: true },
        { type: "move", target: "seito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "卒業アルバム撮影の暗室",
          text: "「はい、チーズ」\n翌日、卒業アルバムの集合写真の最後列に、見覚えのない一人が写っていた。顔は、あなたの、見たこともない、笑顔だった。",
        },
      ],
    })),
  ],
};
