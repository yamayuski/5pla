import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「下校路の防犯見守り」の演出データ。
 * interact 連鎖、zone 発火、人影 gakudou-hito / gakudou-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakudou-gekou-michi-doa-atf9",
  title: "下校路の防犯見守り",
  intro: [
    "夕暮れの通学路。",
    "遠くで、チャイム。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夕暮れの通学路。見守りを、する。", duration: 5 },
        { type: "objective", text: "黄色い旗を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hata", label: "黄色い旗を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hata" }, volume: 0.6 },
        { type: "subtitle", text: "児童名簿の人数が、一人、多い。最後の名前が、書き変わり続けて、読めない。", duration: 5 },
        { type: "objective", text: "ベストを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "vest", label: "ベストを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "vest" }, volume: 0.6 },
        { type: "subtitle", text: "ベストの袖が、小さな手で、引かれた。振り向くと、誰も、いない。", duration: 5 },
        { type: "objective", text: "児童名簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "meibo", label: "児童名簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "防犯ブザーが、ひとりでに、鳴る。鳴らしたのは、あなたの、背後の誰か。", duration: 5 },
        { type: "objective", text: "防犯ブザーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "buzzer", label: "防犯ブザーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "buzzer" }, volume: 0.6 },
        { type: "subtitle", text: "黄色い旗の影が、子供の姿に、変わる。道の先を、指さす。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "列の後ろで、ひた、ひた、と、小さな足音。数えると、一人、多い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gakudou-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "夕暮れの道の端、ランドセルの小さな影。列の、最後尾。ずっと、うつむいて、ついてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gakudou-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gakudou-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gakudou-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "夕暮れが、一瞬で、夜になる。ランドセルの子が、顔を、上げる。顔の位置に、のっぺりとした、空洞。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gakudou-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gakudou-hito2", visible: false },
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
        { type: "lights", group: "gg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "詰所の戸の外、ランドセルの影が、列になって、近づく。全員、同じ歩幅で、同じ方向を、見ている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gakudou-hito2", visible: true },
        { type: "move", target: "gakudou-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gakudou-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakudou-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakudou-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "下校路の防犯見守り",
          text: "「いっしょに、かえろう」\n翌朝、通学路の児童名簿の最後に、あなたの名前が、足されていた。ランドセルが、道に、一つ、置かれていた。",
        },
      ],
    })),
  ],
};
