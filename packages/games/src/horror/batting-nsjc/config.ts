import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「百球目」の演出データ。
 * 場内灯 group hall、奥のケージ灯 group cage、球数表示 counter / n1〜n3（切り替え）、打席の看板 start（interact）、人影 watcher / pitcher。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "batting-nsjc",
  title: "百球目",
  intro: [
    "閉店後のバッティングセンター。常連の特権で、百球打ち放題。",
    "球が尽きるまで、帰れない。",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.02, 0.03, 0.02], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉店後の貸し切り。百球、打ち切ったら帰っていい。", duration: 5 },
        { type: "objective", text: "打席に立つ" },
      ],
    },
    {
      id: "stand",
      when: { type: "interact", target: "start", label: "打席に立つ", maxDistance: 3 },
      unless: ["n20"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "subtitle", text: "球が出始める。重い金属音が、広い空間に反響する。", duration: 5 },
      ],
    },
    {
      id: "n20",
      when: { type: "time", at: 60 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "球は、機械から出ている。……はずだ。数だけ、確実に減っていく。", duration: 5 },
      ],
    },
    {
      id: "w-on",
      when: { type: "time", at: 85 },
      actions: [
        { type: "visible", target: "watcher", visible: true },
        { type: "subtitle", text: "端のケージに、誰かが立って、見ている。さっきまで、いなかった。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "w-gone",
      when: { type: "lookAway", target: "watcher", minAngleDeg: 65 },
      requires: ["w-on"],
      actions: [
        { type: "visible", target: "watcher", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "n2",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "counter", visible: false },
        { type: "visible", target: "n1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "残り20球。……球が、機械の方から来ていない。右の暗がりから、飛んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
        { type: "lights", group: "hall", on: false },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "n3",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "n1", visible: false },
        { type: "visible", target: "n2", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "残り0球。それでも、球は止まらない。数字だけが、止まっている。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
      ],
    },
    {
      id: "lights-cage",
      when: { type: "time", at: 190 },
      actions: [
        { type: "visible", target: "n2", visible: false },
        { type: "visible", target: "n3", visible: true },
        { type: "lights", group: "cage", on: true },
        { type: "visible", target: "pitcher", visible: true },
        { type: "sound", sound: "step", at: { node: "pitcher" }, volume: 0.7 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "奥のケージに、照明が点いた。投げているのは、機械ではない。", duration: 5 },
        { type: "face", target: "pitcher" },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pitcher", maxAngleDeg: 22, maxDistance: 24 },
      requiresAny: ["lights-cage"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pitcher" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pitcher" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "百球目",
          text: "防犯カメラには、百球目を打った後、誰もいない打席に、百一球目が飛んでくる映像が残っていた。\n球の出所は、どのカメラにも、写っていなかった。",
        },
      ],
    })),
  ],
};
