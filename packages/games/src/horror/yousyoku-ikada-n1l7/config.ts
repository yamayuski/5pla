import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養殖いかだの夜番」の演出データ。
 * interact 連鎖、zone 発火、人影 gyoshi / gyoshi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yousyoku-ikada-n1l7",
  title: "養殖いかだの夜番",
  intro: [
    "海上の養殖いかだ。",
    "波の、軋む音。",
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
        { type: "subtitle", text: "海上の養殖いかだ。夜の見回りをする。", duration: 5 },
        { type: "objective", text: "いけす網を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ikesu", label: "いけす網を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ikesu" }, volume: 0.6 },
        { type: "subtitle", text: "八つ目のいけすの魚が、全て、水面で、こちらを見上げている。口が、動く。", duration: 5 },
        { type: "objective", text: "餌箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "esabako", label: "餌箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "esabako" }, volume: 0.6 },
        { type: "subtitle", text: "餌箱の餌が、魚の餌ではない。小さな、爪のようなもの。", duration: 5 },
        { type: "objective", text: "望遠ランプを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "lamp5", label: "望遠ランプを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "lamp5" }, volume: 0.6 },
        { type: "subtitle", text: "ランプが水面を照らす。網の下に、白い影が、びっしり、群れている。", duration: 5 },
        { type: "objective", text: "見回り日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi2", label: "見回り日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nisshi2" }, volume: 0.6 },
        { type: "subtitle", text: "日誌「八つ目は、のぞくな」。筆跡は、あなた。日付は、明日。", duration: 5 },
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
        { type: "subtitle", text: "波が、いかだを、揺らし始める。網が、軋む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gyoshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "いかだの端に、漁師が、立っている。網を、引き揚げ続けている。網の中身は、毎回、人の髪。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gyoshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gyoshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gyoshi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての網から、濡れた手が一斉に突き出す。いかだが、傾き、無数の人の顔をした魚が、あなたに、跳ねかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gyoshi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gyoshi2", visible: false },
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
        { type: "lights", group: "yi", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "いかだの縁を、何かが、這い上がる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yi", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gyoshi2", visible: true },
        { type: "move", target: "gyoshi2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gyoshi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gyoshi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gyoshi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養殖いかだの夜番",
          text: "「えさの、じかんだよ」\n翌朝、いかだの番小屋は無人。いけすの八つ目には、見慣れない魚が一匹、あなたの腕時計を、口にくわえて、泳いでいた。",
        },
      ],
    })),
  ],
};
