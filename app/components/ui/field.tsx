import clsx from "clsx";
import s from "./field.module.css";

/* Champ de formulaire : libelle mono + input ou textarea. S'adapte au fond. */
interface FieldProps {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "textarea";
  autoComplete?: string;
  required?: boolean;
  rows?: number;
  className?: string;
}

export function Field({ id, name, label, type = "text", autoComplete, required, rows = 6, className }: FieldProps) {
  return (
    <div className={clsx(s.field, className)}>
      <label htmlFor={id} className={s.label}>
        {label}
      </label>
      {type === "textarea" ? (
        <textarea id={id} name={name} rows={rows} required={required} className={s.control} />
      ) : (
        <input id={id} name={name} type={type} autoComplete={autoComplete} required={required} className={s.control} />
      )}
    </div>
  );
}
