import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「無人精米所」の演出データ。
 * 照明 group hut、精米機 mill、人影 worker / out1 / out2、扉 entrance。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seimai-jo-cgxe",
  title: "無人精米所",
  intro: [
    "田んぼ道の無人精米所。夜に、米を持ち込んだ。",
    "投入口に、百円玉を入れる。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.014 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "田んぼ道の無人精米所。夜中に、米を精米しに来た。", duration: 5 },
        { type: "objective", text: "コインを入れて、精米する" },
      ],
    },
    {
      id: "coin",
      when: { type: "interact", target: "coin", label: "百円を入れる", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mill" }, volume: 0.5 },
        { type: "subtitle", text: "百円玉が、チャリン、と落ちた。……返却口に、戻ってこない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "run",
      when: { type: "after", trigger: "coin", delay: 4 },
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mill" }, volume: 0.8 },
        { type: "shake", intensity: 0.01, duration: 4 },
        { type: "subtitle", text: "ゴウン、と機械が回りだした。精米の時間は、五分。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "outlet",
      when: { type: "interact", target: "outlet", label: "排出口を見る", maxDistance: 3 },
      requires: ["coin"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mill" }, volume: 0.6 },
        { type: "subtitle", text: "白い米ではなく、細い、長い髪の毛が、一本ずつ、落ちてくる。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "out1",
      when: { type: "time", at: 80 },
      actions: [
        { type: "visible", target: "out1", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外に、人影が立っている。田んぼの中で、微動だにしない。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "out1-gone",
      when: { type: "lookAway", target: "out1", minAngleDeg: 65 },
      requires: ["out1"],
      actions: [
        { type: "visible", target: "out1", visible: false },
        { type: "sound", sound: "knock", at: { node: "window" }, volume: 0.5 },
      ],
    },
    {
      id: "out2",
      when: { type: "time", at: 125 },
      actions: [
        { type: "visible", target: "out2", visible: true },
        { type: "visible", target: "out1", visible: true },
        { type: "subtitle", text: "窓の外に、二人目。こちらの動きに合わせて、頭を傾ける。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "hair",
      when: { type: "interact", target: "outlet", label: "排出口を見る", maxDistance: 3 },
      requires: ["outlet"],
      actions: [
        { type: "subtitle", text: "髪の山が、膝の高さまで。……袋に、どんどん、詰まっていく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "hut", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.6 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "停電。機械だけが、暗闇で、回り続けている。", duration: 5 },
        { type: "heartbeat", bpm: 115 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "door", door: "entrance", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "entrance" }, volume: 0.8 },
        { type: "visible", target: "worker", visible: true },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "入口が、閉まった。機械の裏に、髪の長い人が、背を向けて立っている。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "機械を止める" },
      ],
    },
    {
      id: "stop",
      when: { type: "interact", target: "mill", label: "機械を止める", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mill" }, volume: 0.2 },
        { type: "move", target: "worker", to: [0, 0, 6.5], duration: 0.8 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "機械が止まった静寂のなか、背後で、髪を引きずる音が、近づいてきた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["stop", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "worker", to: [0, 0, 6.5], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "worker", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["stop", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "worker" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "worker" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "無人精米所",
          text: "翌朝、農家の人が小屋を開けると、機械の中には、白い米が、いっぱいに詰まっていた。\n米袋の底には、百円玉と、長い髪の毛が、一束。",
        },
      ],
    })),
  ],
};
