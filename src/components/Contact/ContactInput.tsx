interface ContactInputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  textarea?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function ContactInput({
  label,
  name,
  type = "text",
  placeholder,
  textarea = false,
  value,
  onChange,
}: ContactInputProps) {
  const id = `contact-${name}`;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-gray-300">
        {label}{name !== "phone" && <span aria-hidden="true"> *</span>}
      </label>

      {textarea ? (
        <textarea
          id={id}
          rows={5}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          maxLength={5000}
          className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-sky-500"
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={name !== "phone"}
          maxLength={name === "name" ? 150 : name === "email" ? 320 : 80}
          autoComplete={name === "name" ? "name" : name === "email" ? "email" : "tel"}
          className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-sky-500"
        />
      )}
    </div>
  );
}
