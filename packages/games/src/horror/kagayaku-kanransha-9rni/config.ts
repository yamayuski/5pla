import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「観覧車の運転室」の演出データ。
 * 運転レバー lever3 → gondola → cam3 → mic2 の interact 連鎖、zone 発火の音楽、人影 jouki / kankyaku、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kagayaku-kanransha-9rni",
  title: "観覧車の運転室",
  intro: [
    "閉園後の遊園地。",
    "遠くで、観覧車の、軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.03, 0.06], density: 0.02 },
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
        { type: "subtitle", text: "閉園後の遊園地。観覧車の運転室で、点検をする。", duration: 5 },
        { type: "objective", text: "運転レバーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lever3", label: "運転レバーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "lever3" }, volume: 0.6 },
        { type: "subtitle", text: "レバーを倒す。観覧車が、一周する。戻ってきたゴンドラに、人影が、一つ、乗っている。", duration: 5 },
        { type: "objective", text: "ゴンドラ表示を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gondola", label: "ゴンドラ表示を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gondola" }, volume: 0.6 },
        { type: "subtitle", text: "ゴンドラ表示。乗車人数「一」。次の周では、「二」。人数は、あなたが、見るたび、増える。", duration: 5 },
        { type: "objective", text: "監視モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cam3", label: "監視モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "cam3" }, volume: 0.6 },
        { type: "subtitle", text: "モニター。全ゴンドラの人影が、窓に顔を、押し付けて、こちらを、見ている。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mic2", label: "マイクを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mic2" }, volume: 0.6 },
        { type: "subtitle", text: "園内放送。「本日は、ご乗車ありがとう。最後に、運転手様も、どうぞ」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "観覧車の全ゴンドラに、灯りが点く。園内に、遊園地の音楽が、流れ始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jouki", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の観覧車の下に、乗客。誰もいないはずのゴンドラの扉を、一つずつ、閉めて、回っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jouki", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jouki", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kankyaku", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "運転室のドアから、ゴンドラの乗客たちが、全員、降りてくる。同じ笑顔のまま。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kankyaku", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kankyaku", visible: false },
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
        { type: "lights", group: "kk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "運転室のドアが、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kankyaku", visible: true },
        { type: "move", target: "kankyaku", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kankyaku", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kankyaku" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kankyaku" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "観覧車の運転室",
          text: "「どうぞ、ご乗車ください」\n翌朝、観覧車の頂上のゴンドラに、あなたの上着が、掛かっていた。乗車人数の表示は、「満席」だった。",
        },
      ],
    })),
  ],
};
