import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「トランクルーム」の演出データ。
 * 通路灯 group corr、部屋の灯り group room104、シャッターの看板 u101〜u106（interact）、非常口 exit、人影 shade / inside。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "trunkroom-a8vp",
  title: "トランクルーム",
  intro: [
    "深夜のトランクルーム。冬物の荷物を取りに来た。",
    "利用者は、他にいないはずの、時間。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 12] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "深夜のトランクルーム。冬物の荷物を、取りに来た。", duration: 5 },
        { type: "objective", text: "104の部屋を探す" },
      ],
    },
    {
      id: "map",
      when: { type: "look", target: "map", maxAngleDeg: 35, maxDistance: 5 },
      actions: [
        { type: "subtitle", text: "あなたの部屋：104。……入口の案内図には、そう書かれている。", duration: 5 },
      ],
    },
    {
      id: "u101",
      when: { type: "interact", target: "u101", label: "シャッターを見る", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.4 },
        { type: "subtitle", text: "101。鍵がかかっている。中から、紙袋の、擦れる音。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "u102",
      when: { type: "interact", target: "u102", label: "シャッターを見る", maxDistance: 3 },
      requires: ["u101"],
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.4 },
        { type: "subtitle", text: "102。シャッターの隙間から、赤ちゃんの靴が、のぞいている。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "shade-on",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "shade", visible: true },
        { type: "subtitle", text: "通路の奥に、人が立っている。他の利用者だろうか。……この時間に？", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "shade-gone",
      when: { type: "lookAway", target: "shade", minAngleDeg: 65 },
      requires: ["shade-on"],
      actions: [
        { type: "visible", target: "shade", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "背後のシャッターが、一つ、上がった。", duration: 5 },
      ],
    },
    {
      id: "u103",
      when: { type: "interact", target: "u103", label: "シャッターを見る", maxDistance: 3 },
      requires: ["u102"],
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.4 },
        { type: "subtitle", text: "103。……あなたの冬物の、コートが、ハンガーにかかっている。ここは、あなたの部屋では、ない。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "u104",
      when: { type: "interact", target: "u104", label: "自分の部屋を開ける", maxDistance: 3 },
      requires: ["u103"],
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.6 },
        { type: "lights", group: "corr", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "104。シャッターを上げると、真っ暗な部屋に、あなたの生活が、そっくり、積まれていた。……ベッドの上に、人の形の、布団。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "objective", text: "非常口へ" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 140 },
      unless: ["u104"],
      actions: [
        { type: "lights", group: "corr", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "通路の灯りが、奥から順に、消えていく。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "exit",
      when: { type: "zone", center: [0, 1.5, 20.5], radius: 3.0 },
      requiresAny: ["u104", "auto-dark"],
      unless: SCARES,
      actions: [
        { type: "door", door: "exit", state: "unlock" },
        { type: "door", door: "exit", state: "open" },
        { type: "lights", group: "room104", on: true },
        { type: "visible", target: "inside", visible: true },
        { type: "face", target: "inside" },
        { type: "visible", target: "shade", visible: true },
        { type: "sound", sound: "creak", at: { node: "exit" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "非常口が、開いた。……外には、さっきの、人が、立っている。", duration: 5 },
      ],
    },
    {
      id: "exit-auto",
      when: { type: "time", at: 210 },
      unless: ["exit", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "exit", state: "unlock" },
        { type: "door", door: "exit", state: "open" },
        { type: "visible", target: "shade", visible: true },
        { type: "face", target: "shade" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "非常口が、ひとりでに開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shade", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["exit", "exit-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "トランクルーム",
          text: "翌朝、管理会社は言った。104号室は、半年前から、契約者がいない、と。\n荷物は、あなたの冬物のコートだけが、一着、ハンガーに、かかっていた。",
        },
      ],
    })),
  ],
};
