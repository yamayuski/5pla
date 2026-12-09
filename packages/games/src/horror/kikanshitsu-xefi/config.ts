import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「機関室の当直」の演出データ。
 * 圧力計 gauge-1/2 と日誌 log の interact 連鎖、人影 oiler / captain、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kikanshitsu-xefi",
  title: "機関室の当直",
  intro: [
    "停泊中の貨物船。深夜二時の機関室。",
    "当直の見回りで、計器を確かめる。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.05], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.5 },
        { type: "subtitle", text: "停泊中の貨物船、深夜二時の機関室。当直の見回りで、圧力計の針を読む。", duration: 5 },
        { type: "objective", text: "圧力計を読む" },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "gauge-1", label: "圧力計を読む", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "gauge-1" }, volume: 0.5 },
        { type: "subtitle", text: "針が、規則正しく、脈を打っている。エンジンは、止まっているはずだ。", duration: 5 },
        { type: "objective", text: "次の圧力計を読む" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "g2",
      when: { type: "interact", target: "gauge-2", label: "圧力計を読む", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gauge-2" }, volume: 0.6 },
        { type: "subtitle", text: "針が、あなたの心拍と、同じ速さで動いている。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "o1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "oiler", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "エンジンの陰に、油にまみれた作業服。顔が、潰れたように黒い。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "o1-gone",
      when: { type: "lookAway", target: "oiler", minAngleDeg: 70 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "oiler", visible: false },
        { type: "sound", sound: "rattle", at: { node: "engine" }, volume: 0.7 },
        { type: "subtitle", text: "エンジンの鼓動が、一拍、遅れた。", duration: 5 },
      ],
    },
    {
      id: "log",
      when: { type: "interact", target: "log", label: "当直日誌を読む", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "log" }, volume: 0.5 },
        { type: "subtitle", text: "今夜の当直者の欄に、あなたの名前。昨日も、一昨日も、十年前の日付も。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "lights", group: "engine", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 114 },
        { type: "subtitle", text: "エンジンの鼓動が止まった。静寂の中で、あなたの鼓動だけが、二重に聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "engine", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "captain", visible: true },
        { type: "move", target: "captain", to: [0, 0, 6], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "captain", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "captain" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "captain" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "機関室の当直",
          text: "「当直、交代の時間だ」\n翌朝、機関室の日誌の最後の行に、あなたの署名があった。\nインクは、まだ乾いていなかった。",
        },
      ],
    })),
  ],
};
