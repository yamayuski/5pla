import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回転扉」の演出データ。
 * 照明 group lobby、回転扉 revolve、人影 r1〜r3 / guard、扉 lift-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaiten-tobira-bdrp",
  title: "回転扉",
  intro: [
    "オフィスビルの夜間警備。ロビーの回転扉を、確かめる。",
    "無人のロビーで、受付の灯りだけがついている。",
  ],
  spawn: { position: [0, 1.6, 3.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.01 },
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
        { type: "subtitle", text: "夜間警備。ビルの入口の回転扉を、夜は止める決まりだ。", duration: 5 },
        { type: "objective", text: "回転扉を確かめて、ロビーを見回る" },
      ],
    },
    {
      id: "rev1",
      when: { type: "interact", target: "revolve", label: "回転扉を押す", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "creak", at: { node: "revolve" }, volume: 0.6 },
        { type: "visible", target: "r1", visible: true },
        { type: "subtitle", text: "ギィ、と一周。受付の奥に、人影が、一人。「いらっしゃいませ」と、小さな声。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "r1", minAngleDeg: 65 },
      requires: ["rev1"],
      actions: [
        { type: "visible", target: "r1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "dir",
      when: { type: "interact", target: "directory", label: "案内板を見る", maxDistance: 3 },
      requires: ["rev1"],
      actions: [
        { type: "subtitle", text: "夜間入館者　０名。……画面の数字が、ゆっくり、１、２、と、増えていく。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "rev2",
      when: { type: "time", at: 80 },
      actions: [
        { type: "sound", sound: "creak", at: { node: "revolve" }, volume: 0.7 },
        { type: "visible", target: "r1", visible: true },
        { type: "visible", target: "r2", visible: true },
        { type: "subtitle", text: "回転扉が、誰も押していないのに、一周した。人影が、二つ。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "move",
      when: { type: "lookAway", target: "r2", minAngleDeg: 65 },
      requires: ["rev2"],
      actions: [
        { type: "move", target: "r1", to: [-1, 0, 8], duration: 4 },
        { type: "move", target: "r2", to: [1, 0, 8], duration: 4 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "rev3",
      when: { type: "time", at: 130 },
      actions: [
        { type: "sound", sound: "creak", at: { node: "revolve" }, volume: 0.8 },
        { type: "visible", target: "r3", visible: true },
        { type: "lights", group: "lobby", on: false },
        { type: "flicker", duration: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "三度目。人影が三つ。ロビーの灯りが、すべて、落ちた。", duration: 5 },
        { type: "heartbeat", bpm: 105 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "rev3", delay: 5 },
      actions: [
        { type: "lights", group: "lobby", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "guard", visible: true },
        { type: "subtitle", text: "回転扉の中に、警備員が立っている。……制服の名札は、あなたの名前。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
        { type: "objective", text: "外へ出る" },
      ],
    },
    {
      id: "exit",
      when: { type: "interact", target: "revolve", label: "外へ出る", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "slam", at: { node: "revolve" }, volume: 1.0 },
        { type: "move", target: "guard", to: [0, 0, 2.2], duration: 0.6 },
        { type: "visible", target: "r1", visible: true },
        { type: "visible", target: "r2", visible: true },
        { type: "visible", target: "r3", visible: true },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "押した扉が、動かない。向こう側から、誰かが、同じ力で、押し返している。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["exit", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "guard", to: [0, 0, 2.2], duration: 1.5 },
        { type: "sound", sound: "creak", at: { node: "revolve" }, volume: 1.0 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guard", maxAngleDeg: 25, maxDistance: 10 },
      requiresAny: ["exit", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guard" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guard" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回転扉",
          text: "翌朝、ビルの入館記録には、夜間警備員の入館が、二名分、記録されていた。\n出館は、一名分。回転扉は、朝まで、ゆっくり、回り続けていた。",
        },
      ],
    })),
  ],
};
