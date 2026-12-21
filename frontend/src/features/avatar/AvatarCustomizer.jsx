import { useState } from 'react';
import { RefreshCw, Save, Sparkles, X } from 'lucide-react';
import AvatarDisplay from './AvatarDisplay';
import {
  ACCESSORIES,
  BG_COLORS,
  EXPRESSIONS,
  FACE_SHAPES,
  HAIR_COLORS,
  HAIR_STYLES,
  OUTFITS,
  OUTFIT_COLORS,
  SKIN_TONES,
  generateAvatarFromSeed,
  resolveAvatarConfig,
} from './avatarConfig';

export default function AvatarCustomizer({ initialAvatar, seed, onSave, onClose }) {
  const [config, setConfig] = useState(() => resolveAvatarConfig(initialAvatar, seed));

  const update = (key, val) => setConfig((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4 backdrop-blur-xs">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#FF6B2B]" />
            <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
              Customize Your Cravely Avatar
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          {/* Preview */}
          <div className="md:col-span-5 flex flex-col items-center justify-center rounded-3xl bg-[#FFF8F0] p-6 border border-orange-100">
            <AvatarDisplay avatar={config} seed={seed} size={140} />
            <p className="mt-3 text-xs font-semibold text-stone-500">Live Avatar Preview</p>
            <button
              type="button"
              onClick={() => setConfig(generateAvatarFromSeed(`${seed}-${Date.now()}`))}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#E85517] hover:bg-orange-50 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Shuffle Style
            </button>
          </div>

          {/* Controls */}
          <div className="md:col-span-7 space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase text-stone-400">Skin Tone</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {SKIN_TONES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => update('skinTone', s.hex)}
                    title={s.label}
                    className={`h-7 w-7 rounded-full border-2 cursor-pointer ${
                      config.skinTone === s.hex ? 'border-[#FF6B2B] scale-110' : 'border-white'
                    }`}
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase text-stone-400">Face & Expression</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {FACE_SHAPES.map((shape) => (
                  <button
                    key={shape}
                    type="button"
                    onClick={() => update('faceShape', shape)}
                    className={`rounded-full px-3 py-1 text-xs font-bold capitalize cursor-pointer ${
                      config.faceShape === shape
                        ? 'bg-[#1E1B18] text-white'
                        : 'bg-orange-50 text-stone-700'
                    }`}
                  >
                    {shape}
                  </button>
                ))}
                {EXPRESSIONS.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => update('expression', exp.id)}
                    className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                      config.expression === exp.id
                        ? 'bg-[#FF6B2B] text-white'
                        : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {exp.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase text-stone-400">Hairstyle & Color</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {HAIR_STYLES.map((hs) => (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => update('hairStyle', hs.id)}
                    className={`rounded-full px-2.5 py-1 text-xs font-bold cursor-pointer ${
                      config.hairStyle === hs.id
                        ? 'bg-[#1E1B18] text-white'
                        : 'bg-orange-50 text-stone-700'
                    }`}
                  >
                    {hs.label}
                  </button>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {HAIR_COLORS.map((hc) => (
                  <button
                    key={hc.id}
                    type="button"
                    onClick={() => update('hairColor', hc.hex)}
                    title={hc.label}
                    className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                      config.hairColor === hc.hex ? 'border-[#FF6B2B] scale-110' : 'border-white'
                    }`}
                    style={{ backgroundColor: hc.hex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase text-stone-400">Outfit & Accessories</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {OUTFITS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => update('outfit', o.id)}
                    className={`rounded-full px-2.5 py-1 text-xs font-bold cursor-pointer ${
                      config.outfit === o.id
                        ? 'bg-[#1E1B18] text-white'
                        : 'bg-orange-50 text-stone-700'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {OUTFIT_COLORS.map((oc) => (
                  <button
                    key={oc.id}
                    type="button"
                    onClick={() => update('outfitColor', oc.hex)}
                    title={oc.label}
                    className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                      config.outfitColor === oc.hex ? 'border-[#1E1B18] scale-110' : 'border-white'
                    }`}
                    style={{ backgroundColor: oc.hex }}
                  />
                ))}
                {BG_COLORS.map((bg) => (
                  <button
                    key={bg}
                    type="button"
                    onClick={() => update('bgColor', bg)}
                    title="Background"
                    className={`h-6 w-6 rounded-md border-2 cursor-pointer ${
                      config.bgColor === bg ? 'border-[#FF6B2B]' : 'border-stone-200'
                    }`}
                    style={{ backgroundColor: bg }}
                  />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {ACCESSORIES.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => update('accessory', acc.id)}
                    className={`rounded-full px-2.5 py-1 text-xs font-bold cursor-pointer ${
                      config.accessory === acc.id
                        ? 'bg-[#FF6B2B] text-white'
                        : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {acc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2.5 border-t border-stone-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-stone-200 px-4 py-2.5 text-xs font-bold text-stone-700 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(config)}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF6B2B] px-5 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
          >
            <Save className="h-4 w-4" /> Save Avatar
          </button>
        </div>
      </div>
    </div>
  );
}
