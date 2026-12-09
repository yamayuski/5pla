import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ナースコール」の演出データ。
 * 廊下の照明 group hall、301/303 の室内灯 group r301 / r303。呼出表示 call-board(-b)、入口の札 room-301〜304（調べる）、
 * 戸 door-301〜304、人影 fig-301 / fig-303。フック：boardBlink / boardOn。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nurse-call-qeza",
  title: "ナースコール",
  intro: [
    "夜勤の巡回。三階の病棟は、今夜は全室の患者さんが退院したあとの、空き病棟だと聞いた。",
    "なのに、ステーションの呼出ランプが点いた。",
  ],
  spawn: { position: [0, 1.6, 2.2], lookAt: [0, 1.5, 14] },
  fog: { color: [0.02, 0.03, 0.03], density: 0.015 },
  ambient: { intensity: 0.1, color: [0.8, 0.95, 0.9] },
  flashlight: { enabled: false, intensity: 0.55, angleDeg: 40, range: 12, color: [0.95, 1, 1] },
  walkSpeed: 0.085,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: { node: "call-board" }, volume: 0.3 },
        { type: "subtitle", text: "薬品の匂いと、天井灯の低いうなり。呼出表示は「なし」。", duration: 5 },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "call-302",
      when: { type: "time", at: 30 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "call-board" }, volume: 0.7 },
        { type: "subtitle", text: "ピンポーン。呼出表示に「302」。誰もいないはずの病室から。", duration: 5 },
        { type: "objective", text: "302号室を確認する" },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "check-302",
      when: { type: "interact", target: "room-302", label: "302号室を確認する", maxDistance: 2.4 },
      requires: ["call-302"],
      actions: [
        { type: "door", door: "door-302", state: "open" },
        { type: "sound", sound: "creak", at: { node: "room-302" }, volume: 0.6 },
        { type: "subtitle", text: "空のベッド。枕元のナースコールのボタンだけが、まだ、押し込まれている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "call-301",
      when: { type: "time", at: 100 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "call-board" }, volume: 0.7 },
        { type: "lights", group: "r301", on: true },
        { type: "subtitle", text: "呼出表示が「301」に変わった。301号室の戸の下から、灯りが漏れている。", duration: 5 },
        { type: "objective", text: "301号室を確認する" },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "check-301",
      when: { type: "interact", target: "room-301", label: "301号室を確認する", maxDistance: 2.4 },
      requires: ["call-301"],
      actions: [
        { type: "door", door: "door-301", state: "open" },
        { type: "visible", target: "fig-301", visible: true },
        { type: "sound", sound: "creak", at: { node: "room-301" }, volume: 0.6 },
        { type: "subtitle", text: "窓際に、入院着の女性が立っている。壁を向いたまま、ずっと動かない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "fig-301-away",
      when: { type: "lookAway", target: "fig-301", minAngleDeg: 70 },
      requires: ["check-301"],
      actions: [
        { type: "visible", target: "fig-301", visible: false },
        { type: "door", door: "door-301", state: "close" },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "phone-station",
      when: { type: "time", at: 165 },
      actions: [
        { type: "sound", sound: "phone", at: { node: "call-board" }, volume: 0.8 },
        { type: "lights", group: "hall", on: false },
        { type: "subtitle", text: "ステーションの内線が鳴る。受話器からは、息づかいだけが聞こえる。", duration: 5 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    { id: "hall-on", when: { type: "after", trigger: "phone-station", delay: 3 }, actions: [{ type: "lights", group: "hall", on: true }, { type: "flicker", duration: 1 }] },
    // ---- 逃げ道が塞がる ----
    {
      id: "all-call",
      when: { type: "time", at: 215 },
      actions: [
        { type: "custom", name: "boardBlink" },
        { type: "door", door: "door-302", state: "slam" },
        { type: "door", door: "door-304", state: "open" },
        { type: "door", door: "door-303", state: "close" },
        { type: "lights", group: "hall", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 6 },
        { type: "sound", sound: "slam", at: [-1.5, 1, 9], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "呼出表示が「303」だけを繰り返す。廊下の灯りは落ち、304号室の戸が勝手に開いた。", duration: 6 },
        { type: "objective", text: "303号室を確認する" },
      ],
    },
    {
      id: "check-303",
      when: { type: "interact", target: "room-303", label: "303号室を確認する", maxDistance: 2.4 },
      requires: ["all-call"],
      unless: SCARES,
      actions: [
        { type: "door", door: "door-303", state: "open" },
        { type: "lights", group: "r303", on: true },
        { type: "visible", target: "fig-303", visible: true },
        { type: "sound", sound: "breath", at: { node: "fig-303" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ベッドの上、シーツをかぶった何かが、ゆっくりと上体を起こした。", duration: 5 },
      ],
    },
    {
      id: "check-auto",
      when: { type: "after", trigger: "all-call", delay: 40 },
      unless: ["check-303", ...SCARES],
      actions: [
        { type: "door", door: "door-303", state: "open" },
        { type: "lights", group: "r303", on: true },
        { type: "visible", target: "fig-303", visible: true },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "303号室の戸が開き、ベッドの上で何かが起き上がった。", duration: 5 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "fig-303", maxAngleDeg: 22, maxDistance: 12 },
      requiresAny: ["check-303", "check-auto"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "fig-303" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "visible", target: "fig-303", visible: true }, { type: "jumpscare", figure: "fig-303" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ナースコール",
          text: "翌朝、ナースステーションの呼出履歴には、使われていない病室から二百十一回の呼出が残っていた。\n最後の一回だけは、ステーションの内線からだった。",
        },
      ],
    })),
  ],
};
