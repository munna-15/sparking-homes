import { site } from "@/config/site";

export const inputCls =
  "min-h-[3.1rem] w-full rounded-[10px] border-[1.5px] border-[#b7d2d5] bg-white px-3.5 text-ink focus:border-teal";
export const labelCls = "mb-1.5 block text-[15px] font-bold";

const d = site.form.homeDetails;

function Select({ uid, name, label, options }: { uid: string; name: string; label: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={`${uid}-${name}`} className={labelCls}>
        {label}
      </label>
      <select id={`${uid}-${name}`} name={name} defaultValue="" className={inputCls}>
        <option value="">{d.choose}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

/** Pill-style radio group. Works with plain form submission and form.reset(). */
export function PillRadios({
  name,
  legend,
  options,
  required = false,
  error,
}: {
  name: string;
  legend: string;
  options: string[];
  required?: boolean;
  error?: string;
}) {
  return (
    <fieldset>
      <legend className={labelCls}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} required={required && i === 0} className="peer sr-only" />
            <span className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-[#b7d2d5] bg-white px-4 text-[15px] font-bold transition-colors hover:border-teal peer-checked:border-teal peer-checked:bg-teal peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal">
              {o}
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1 text-sm font-semibold text-red-700">{error}</p>}
    </fieldset>
  );
}

/** Bedrooms, bathrooms, square footage, pets and condition. Used by the quote form and the booking window. */
export function HomeDetailsFields({ uid }: { uid: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-line bg-foam p-4">
      <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-teal">{d.heading}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Select uid={uid} name="bedrooms" label={d.bedrooms.label} options={d.bedrooms.options} />
        <Select uid={uid} name="bathrooms" label={d.bathrooms.label} options={d.bathrooms.options} />
        <Select uid={uid} name="sqft" label={d.sqft.label} options={d.sqft.options} />
        <Select uid={uid} name="condition" label={d.condition.label} options={d.condition.options} />
      </div>
      <PillRadios name="pets" legend={d.pets.label} options={d.pets.options} />
    </div>
  );
}
