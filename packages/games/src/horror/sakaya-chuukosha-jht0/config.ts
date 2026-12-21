import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「中古車展示場の事務所」の演出データ。
 * キーボックス keybox → daicho2 → sensor → mado13 の interact 連鎖、zone 発火のクラクション、人影 kyakujin / kyakujin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakaya-chuukosha-jht0",
  title: "中古車展示場の事務所",
  intro: [
    "閉店後の中古車展示場。",
    "遠くで、車のドアの閉まる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.04, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "閉店後の中古車展示場。鍵の管理簿を、確認する。", duration: 5 },
        { type: "objective", text: "キーボックスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "keybox", label: "キーボックスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keybox" }, volume: 0.6 },
        { type: "subtitle", text: "キーボックスの鍵が、一本、減っている。札の車種は、あなたの愛車。", duration: 5 },
        { type: "objective", text: "車両台帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "daicho2", label: "車両台帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daicho2" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の「修復歴あり」の欄。事故の日付は、今夜。同乗者の欄に、あなたの名前。", duration: 5 },
        { type: "objective", text: "センサーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sensor", label: "センサーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sensor" }, volume: 0.6 },
        { type: "subtitle", text: "防犯センサーが、反応する。展示場に、動く物が、ある。映っているのは、車の、中。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado13", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mado13" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の全ての展示車が、事務所の方へ、向きを変えている。エンジンが、かかる。", duration: 5 },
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
        { type: "subtitle", text: "展示場の全車のクラクションが、鳴る。ライトが、事務所を、白く塗りつぶす。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyakujin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の展示車の運転席に、試乗希望の客。契約書を持ったまま、ハンドルを撫でている。顔は、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyakujin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyakujin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyakujin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外の全車のライトが、事務所を照らす。ドアが開き、運転席から降りた客が、鍵を、あなたに差し出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyakujin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyakujin2", visible: false },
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
        { type: "lights", group: "sc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車のドアの開く音が、一台ずつ、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyakujin2", visible: true },
        { type: "move", target: "kyakujin2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyakujin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyakujin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyakujin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "中古車展示場の事務所",
          text: "「ご試乗、どうぞ」\n翌朝、展示場の台帳に、あなたの車が登録されていた。修復歴の欄の「同乗者」は、あなた自身だった。",
        },
      ],
    })),
  ],
};
