import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「最終バス」の演出データ。
 * 待合小屋の灯り group stop、時刻表 timetable / timetable-b、道路を来るバス bus（move で停留位置へ）、
 * 乗降口 bus-door（停車後に現れる・調べる）、運転手 driver、車内の乗客 pax1〜4。フック：busDoor。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "busstop-lastbus-x3pe",
  title: "最終バス",
  intro: [
    "山あいの停留所で、最終バスを待っている。時刻表では、二十二時四十分。",
    "もう二十三時を過ぎた。バスは、まだ来ない。",
  ],
  spawn: { position: [-2.4, 1.6, 1.0], lookAt: [1.5, 1.4, 25] },
  fog: { color: [0.02, 0.025, 0.03], density: 0.02 },
  ambient: { intensity: 0.06, color: [0.7, 0.8, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 12, color: [1, 0.97, 0.9] },
  walkSpeed: 0.08,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: { node: "stop-sign" }, volume: 0.25 },
        { type: "subtitle", text: "虫の声と、小屋の電灯のうなり。道路の先は、闇に溶けている。", duration: 5 },
        { type: "objective", text: "バスを待つ" },
      ],
    },
    {
      id: "timetable-look",
      when: { type: "look", target: "timetable", maxAngleDeg: 25, maxDistance: 4 },
      actions: [{ type: "subtitle", text: "最終は二十二時四十分。とっくに過ぎているのに、なぜ待っているのだろう。", duration: 5 }],
    },
    // ---- 小さな異変 ----
    {
      id: "timetable-swap",
      when: { type: "time", at: 55 },
      actions: [
        { type: "visible", target: "timetable", visible: false },
        { type: "visible", target: "timetable-b", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "時刻表の字が、いつの間にか書き換わっている。「最終 24:13（乗車 一名）」。", duration: 6 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "far-lights",
      when: { type: "time", at: 100 },
      actions: [
        { type: "move", target: "bus", to: [1.6, 0, 40], duration: 8 },
        { type: "sound", sound: "rumble", at: [1.6, 0.5, 40], volume: 0.7 },
        { type: "subtitle", text: "道路の遥か先に、ヘッドライトが二つ。エンジン音は、まるで聞こえない。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "stop-out",
      when: { type: "time", at: 140 },
      actions: [
        { type: "lights", group: "stop", on: false },
        { type: "sound", sound: "static", at: { node: "stop-sign" }, volume: 0.5 },
        { type: "subtitle", text: "小屋の電灯が消えた。ヘッドライトだけが、闇の中で、少しも動いていない。", duration: 5 },
        { type: "drone", level: 0.2 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "bus-arrive",
      when: { type: "time", at: 190 },
      actions: [
        { type: "move", target: "bus", to: [1.6, 0, 11], duration: 12 },
        { type: "sound", sound: "rumble", at: { node: "bus" }, volume: 1 },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 8 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 100 },
        { type: "subtitle", text: "ヘッドライトが一気に近づいてくる。バスが、音もなく滑り込んでくる。", duration: 6 },
      ],
    },
    {
      id: "bus-stop",
      when: { type: "after", trigger: "bus-arrive", delay: 13 },
      actions: [
        { type: "custom", name: "busDoor" },
        { type: "visible", target: "pax1", visible: true },
        { type: "visible", target: "pax2", visible: true },
        { type: "visible", target: "pax3", visible: true },
        { type: "visible", target: "pax4", visible: true },
        { type: "visible", target: "driver", visible: true },
        { type: "sound", sound: "chime", at: { node: "bus" }, volume: 0.9 },
        { type: "sound", sound: "breath", at: { node: "driver" }, volume: 0.6 },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "バスに乗るか、乗らないか" },
        { type: "subtitle", text: "プシュー。扉が開いた。運転手が、無言でこちらを向く。乗客の全員が、窓越しに、こちらを見ている。", duration: 7 },
      ],
    },
    {
      id: "board",
      when: { type: "interact", target: "bus-door", label: "バスに乗る", maxDistance: 3.4 },
      requires: ["bus-stop"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "「ご乗車、ありがとうございます」。運転手の声が、すぐ耳元から聞こえた。", duration: 4 },
        { type: "move", target: "driver", to: [-1.8, 0, 1.4], duration: 2.5 },
      ],
    },
    {
      id: "driver-come",
      when: { type: "after", trigger: "bus-stop", delay: 30 },
      unless: ["board", ...SCARES],
      actions: [
        { type: "move", target: "driver", to: [-1.8, 0, 1.4], duration: 14 },
        { type: "sound", sound: "footsteps", at: { node: "driver" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "乗らないでいると、運転手がバスを降りて、ゆっくりとこちらへ歩いてくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 22, maxDistance: 5 },
      requiresAny: ["board", "driver-come"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "driver" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "driver", visible: true }, { type: "jumpscare", figure: "driver" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "最終バス",
          text: "翌朝、始発のバスの運転手は、停留所の時刻表に「24:13」の欄が書き足されているのを見た。\n営業所の記録では、その便に乗った乗客は、一名だけだった。",
        },
      ],
    })),
  ],
};
