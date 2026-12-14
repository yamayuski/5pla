import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「送電鉄塔の影」の演出データ。
 * interact 連鎖、zone 発火、人影 ys-hito / ys-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yoshin-kensa-nyuin-b5-zhuu",
  title: "送電鉄塔の影",
  intro: [
    "夜の田園。",
    "送電線の、低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "夜の田園。畦道を、帰り道に、歩く。", duration: 5 },
        { type: "objective", text: "鉄塔を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tettou", label: "鉄塔を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tettou" }, volume: 0.6 },
        { type: "subtitle", text: "案内板の、立入禁止の絵。感電した人影が、描かれている。顔が、あなた。", duration: 5 },
        { type: "objective", text: "案内板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "annai", label: "案内板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "annai" }, volume: 0.6 },
        { type: "subtitle", text: "水口の水面に、鉄塔が、逆さに映る。てっぺんで、誰かが、手を振る。", duration: 5 },
        { type: "objective", text: "水口を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mizuguchi", label: "水口を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mizuguchi" }, volume: 0.6 },
        { type: "subtitle", text: "軽トラの荷台に、白い服が、山のように。全部、濡れて、動いている。", duration: 5 },
        { type: "objective", text: "軽トラを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "truck", label: "軽トラを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "truck" }, volume: 0.6 },
        { type: "subtitle", text: "電線が、揺れる。鳥ではない。人の、影が、電線を、渡る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ジジジ、とうなる鉄塔。さっきより、音が、大きい。距離は、縮まっていないのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ys-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畦道の先、電線の真下に、人影。両腕を、広げている。腕の先から、細い糸が、空へ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ys-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ys-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ys-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "電線から、人影が、ゆっくり、降りてくる。手足が、糸で、吊るされたまま、あなたに、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ys-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ys-hito2", visible: false },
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
        { type: "lights", group: "ys", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "畦道の両側の田が、黒い水で、満ちる。鉄塔の影が、足を、のみこむ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ys", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ys-hito2", visible: true },
        { type: "move", target: "ys-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ys-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ys-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ys-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "送電鉄塔の影",
          text: "「つながった。つながった」\n翌朝、鉄塔の根元に、あなたの靴。高圧線の、真下に、焦げた足跡が、一本だけ、続いていた。",
        },
      ],
    })),
  ],
};
