import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「給湯室のポット」の演出データ。
 * 照明 group pantry/corr/meet、マグカップ mug-1〜5、ポット pot、人影 colleague / back、扉 meeting-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuto-0edp",
  title: "給湯室のポット",
  intro: [
    "残業の夜。給湯室で、お茶を淹れる。",
    "ポットは、保温中のランプが灯っている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 3] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "残業中。給湯室で、お茶を淹れる。", duration: 5 },
        { type: "objective", text: "マグカップを洗って、お茶を淹れる（E）" },
      ],
    },
    {
      id: "plug",
      when: { type: "interact", target: "plug", label: "コンセントを見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "プラグは、抜けている。……なのに、ポットは、ぐつぐつ、沸いている。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "mug-1", label: "カップを洗う", maxDistance: 3 },
      requires: ["plug"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mug-1" }, volume: 0.4 },
        { type: "visible", target: "mug-2", visible: true },
        { type: "subtitle", text: "洗ってシンクの横に伏せる。……二つ目が、いつの間にか、並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "pot",
      when: { type: "interact", target: "pot-sign", label: "お茶を注ぐ", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "pot" }, volume: 0.6 },
        { type: "subtitle", text: "注いだ湯から、立ち上る湯気が、人の形に、細く伸びた。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "m2",
      when: { type: "interact", target: "mug-2", label: "カップを洗う", maxDistance: 3 },
      requires: ["pot"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mug-2" }, volume: 0.4 },
        { type: "visible", target: "mug-3", visible: true },
        { type: "visible", target: "mug-4", visible: true },
        { type: "subtitle", text: "洗う。……また、増えた。四つ目まで。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "colleague",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "colleague", visible: true },
        { type: "subtitle", text: "給湯室の入口に、同僚が立っている。「お疲れさま」と、小さな声。……もう、全員、帰ったはず。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "colleague-gone",
      when: { type: "lookAway", target: "colleague", minAngleDeg: 65 },
      requires: ["colleague"],
      actions: [
        { type: "visible", target: "colleague", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "振り向くと、いない。五つ目のカップが、増えている。", duration: 4 },
        { type: "visible", target: "mug-5", visible: true },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "pantry", on: false },
        { type: "lights", group: "corr", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "フロア全体が、停電した。ポットの湯気だけが、暗闇に白く立つ。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "pantry", on: true },
        { type: "lights", group: "corr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "back", visible: true },
        { type: "door", door: "meeting-door", state: "unlock" },
        { type: "sound", sound: "creak", at: { node: "meeting-door" }, volume: 0.7 },
        { type: "subtitle", text: "廊下に、人影。会議室の鍵が、外れた。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "会議室へ行く" },
      ],
    },
    {
      id: "meeting",
      when: { type: "interact", target: "meeting-sign", label: "会議室を開ける", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "door", door: "meeting-door", state: "open" },
        { type: "lights", group: "meet", on: true },
        { type: "move", target: "back", to: [0, 0, 14], duration: 1.0 },
        { type: "sound", sound: "slam", at: { node: "meeting-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "扉を開けた背後で、廊下の人影が、すっと、距離を詰めた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["meeting", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "meeting-door", state: "open" },
        { type: "lights", group: "meet", on: true },
        { type: "move", target: "back", to: [0, 0, 14], duration: 1.5 },
        { type: "sound", sound: "creak", at: { node: "meeting-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "back", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["meeting", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "back" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "back" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "給湯室のポット",
          text: "翌朝、給湯室の洗い桶には、洗い終わったマグカップが、社員の人数と同じだけ、並んでいた。\nどれにも、見覚えのない、口紅の跡が残っていた。",
        },
      ],
    })),
  ],
};
