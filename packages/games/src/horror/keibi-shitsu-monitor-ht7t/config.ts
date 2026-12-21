import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「警備室の十六分割」の演出データ。
 * interact 連鎖、zone 発火、人影 gaisha / gaisha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keibi-shitsu-monitor-ht7t",
  title: "警備室の十六分割",
  intro: [
    "夜の警備室。",
    "モニターの低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜のオフィスビル。警備室で、監視モニターを見る。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monita2", label: "モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monita2" }, volume: 0.6 },
        { type: "subtitle", text: "十六分割の一つ。数秒遅れの映像で、あなたの背後に、立つ人影。今は、いない。", duration: 5 },
        { type: "objective", text: "巡回表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "junkai", label: "巡回表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junkai" }, volume: 0.6 },
        { type: "subtitle", text: "巡回表。「二十三時　異常なし　二十四時　異常なし　二十五時　あなた」。", duration: 5 },
        { type: "objective", text: "鍵箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagibako", label: "鍵箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagibako" }, volume: 0.6 },
        { type: "subtitle", text: "鍵箱の鍵が、全て、同じ番号。「警備室」。内側から、かけるもの。", duration: 5 },
        { type: "objective", text: "仮眠ベッドを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kamin", label: "仮眠ベッドを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kamin" }, volume: 0.6 },
        { type: "subtitle", text: "仮眠ベッドの毛布が、膨らんでいる。誰かの寝息が、モニターの音声に、拾われる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "画面の一つが、一瞬、乱れる。映っていたのは、この部屋の、あなたの背後。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gaisha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "警備室の隅に、制服の人影。モニターではなく、あなたの背中を、じっと見つめている。画面では、あなたしか映らない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gaisha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gaisha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gaisha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての画面に、同じ顔が映る。警備室の扉が、開く。画面の中と、同じ位置に、人影が、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gaisha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gaisha2", visible: false },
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
        { type: "lights", group: "kb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全ての画面が、「信号なし」になる。出口の鍵が、内側から、かかる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gaisha2", visible: true },
        { type: "move", target: "gaisha2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gaisha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gaisha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gaisha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "警備室の十六分割",
          text: "「異常なし」\n翌朝の警備記録は、「異常なし」。モニターの全録画に、あなたの姿は、一度も、映っていなかった。",
        },
      ],
    })),
  ],
};
