import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鉄道博物館の運転シミュレータ」の演出データ。
 * シミュレータ simu → ekimei → shingou → kippu の interact 連鎖、zone 発火のベル、人影 untenshi / shashou、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tetsudo-hakubutsu-fzz7",
  title: "鉄道博物館の運転シミュレータ",
  intro: [
    "閉館後の鉄道博物館。",
    "遠くで、踏切の警報音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.04, 0.045], density: 0.015 },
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
        { type: "subtitle", text: "閉館後の博物館。運転シミュレータの電源を、落とす。", duration: 5 },
        { type: "objective", text: "シミュレータを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "simu", label: "シミュレータを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "simu" }, volume: 0.6 },
        { type: "subtitle", text: "画面の線路に、見覚えのある、博物館の通路。次の駅は、「あなたの現在地」。", duration: 5 },
        { type: "objective", text: "駅名標を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ekimei", label: "駅名標を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ekimei" }, volume: 0.6 },
        { type: "subtitle", text: "駅名標の駅名が、全て、あなたの降りた駅。次の駅だけ、空白。", duration: 5 },
        { type: "objective", text: "信号機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shingou", label: "信号機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "shingou" }, volume: 0.6 },
        { type: "subtitle", text: "信号機が、赤。灯るたび、あなたの背後で、足音が、止まる。", duration: 5 },
        { type: "objective", text: "切符を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kippu", label: "切符を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kippu" }, volume: 0.6 },
        { type: "subtitle", text: "展示の切符。乗車日は、今日。行先は、「終点」。刻印されたのは、あなたの名前。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "館内に、発車ベル。展示車両の、ヘッドライトが、全て、点く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "シミュレータの椅子に、運転士の影。制帽の下で、前方の線路を、凝視している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shashou", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "展示車両の影から、白手袋の車掌が、笛を鳴らし、ぎこちない歩幅で、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shashou", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shashou", visible: false },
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
        { type: "lights", group: "th", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "線路の向こうから、列車の、接近音が、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "th", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shashou", visible: true },
        { type: "move", target: "shashou", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shashou", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashou" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashou" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鉄道博物館の運転シミュレータ",
          text: "「終点です」\n翌朝、博物館の運転シミュレータの記録に、「乗客一名」が、残っていた。降りた記録は、なかった。",
        },
      ],
    })),
  ],
};
