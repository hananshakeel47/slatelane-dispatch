interface ContactInputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  textarea?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
}

export default function ContactInput({
  label,
  name,
  type = "text",
  placeholder,
  textarea = false,
  value,
  onChange,
  required = false,
  autoComplete,
  maxLength,
}: ContactInputProps) {
  const fieldId = `contact-${name}`;
  const fieldClass = "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30";

  return (
    <div>
      <label htmlFor={fieldId} className="mb-2 block text-sm text-gray-300">
        {label}{required ? <span aria-hidden="true" className="ml-1 text-sky-400">*</span> : null}
      </label>
      {textarea ? (
        <textarea
          id={fieldId}
          rows={5}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={fieldClass}
          required={required}
          maxLength={maxLength}
        />
      ) : (
        <input
          id={fieldId}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={fieldClass}
          required={required}
          autoComplete={autoComplete}
          maxLength={maxLength}
        />
      )}
    </div>
  );
}
