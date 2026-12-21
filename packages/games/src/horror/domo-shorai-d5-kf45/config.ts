import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「土砂警戒区域の避難」の演出データ。
 * interact 連鎖、zone 発火、人影 ds-hito / ds-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "domo-shorai-d5-kf45",
  title: "土砂警戒区域の避難",
  intro: [
    "雨の夜の集落。",
    "山から、重い、地鳴り。",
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
        { type: "subtitle", text: "消防団の見回りで、無人の集落を歩く。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kasa", label: "傘立てを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kasa" }, volume: 0.6 },
        { type: "subtitle", text: "回覧板の名簿。全員に、退避済みの印。最後の行だけ、空欄。", duration: 5 },
        { type: "objective", text: "回覧板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kairan", label: "回覧板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kairan" }, volume: 0.6 },
        { type: "subtitle", text: "土嚢が、ひとつ、崩れる。中から、泥の、匂い。", duration: 5 },
        { type: "objective", text: "土嚢を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "donou", label: "土嚢を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "donou" }, volume: 0.6 },
        { type: "subtitle", text: "自転車のベルが、ひとりでに、鳴る。", duration: 5 },
        { type: "objective", text: "古い自転車を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jitensha", label: "古い自転車を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "jitensha" }, volume: 0.6 },
        { type: "subtitle", text: "山の方から、ずるり、と、低い音。", duration: 5 },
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
        { type: "subtitle", text: "傘立ての傘が、全部、濡れている。使われたばかりのように。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ds-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "路地の奥、雨合羽の人影。一軒ずつ、戸を叩いて回っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ds-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ds-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ds-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "雨合羽の人影が、泥水を蹴って走る。フードの下は、土砂そのもの。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ds-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ds-hito2", visible: false },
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
        { type: "lights", group: "ds", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "背後の路地が、土砂で、塞がる。出口の橋が、見えない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ds", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ds-hito2", visible: true },
        { type: "move", target: "ds-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ds-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ds-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ds-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "土砂警戒区域の避難",
          text: "「避難、完了しました」\n翌朝、土砂の下から見つかった集落。名簿の最後の行に、あなたの名前が、書いてある。",
        },
      ],
    })),
  ],
};
