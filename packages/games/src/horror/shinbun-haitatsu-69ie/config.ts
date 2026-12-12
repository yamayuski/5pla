import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「新聞配達の最後の一軒」の演出データ。
 * interact 連鎖、zone 発火、人影 haitatsu-hito / haitatsu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shinbun-haitatsu-69ie",
  title: "新聞配達の最後の一軒",
  intro: [
    "未明の新聞販売所。",
    "自転車の、車輪の回る音。",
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
        { type: "subtitle", text: "未明の仕分け場。朝刊を、揃える。", duration: 5 },
        { type: "objective", text: "新聞の束を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shinbun", label: "新聞の束を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinbun" }, volume: 0.6 },
        { type: "subtitle", text: "順路表の最後の一軒の住所。あなたの、実家。表札の欄に、あなたの名前。", duration: 5 },
        { type: "objective", text: "配達順路表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "junro", label: "配達順路表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junro" }, volume: 0.6 },
        { type: "subtitle", text: "朝刊の見出し。「男性　仕分け場で　死亡」。日付は、今朝。顔写真は、あなた。", duration: 5 },
        { type: "objective", text: "自転車を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jitensha", label: "自転車を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "jitensha" }, volume: 0.6 },
        { type: "subtitle", text: "自転車のベルが、ひとりでに、鳴る。ペダルが、一回転する。誰かが、漕いでいる。", duration: 5 },
        { type: "objective", text: "郵便受けの見本を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yuubin2", label: "郵便受けの見本を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yuubin2" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けの口から、新聞が、一部、押し出される。まだ、インクが、濡れている。", duration: 5 },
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
        { type: "subtitle", text: "束の中の一部に、見出しが、ない部分がある。白紙の紙面に、じわり、と、文字が、にじみ出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haitatsu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "仕分け場の入口に、新聞を抱えた人影。顔が、紙の束で、見えない。朝刊の、一面だけが、こちらを、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haitatsu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haitatsu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haitatsu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "新聞の束が、一斉に、崩れ落ちる。全ての紙面の見出しが、あなたの顔写真に、変わる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haitatsu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haitatsu-hito2", visible: false },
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
        { type: "lights", group: "sh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "仕分け場のシャッターが、降りる。新聞の山の向こうで、足音が、一定の間隔で、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haitatsu-hito2", visible: true },
        { type: "move", target: "haitatsu-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haitatsu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haitatsu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haitatsu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "新聞配達の最後の一軒",
          text: "「あさ、です」\n翌朝、あなたの家の郵便受けに、見覚えのない朝刊が、一部、差し込まれていた。一面は、白紙だった。",
        },
      ],
    })),
  ],
};
