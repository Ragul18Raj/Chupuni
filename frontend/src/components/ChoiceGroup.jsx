/* A row of buttons where exactly one is picked. Used for chips, the
   question-count switch and the review filters.
   options: [{ value, label }] */
export default function ChoiceGroup({ options, value, onChange, className, optionClass, ...aria }) {
  return (
    <div className={className} role="radiogroup" {...aria}>
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          role="radio"
          className={optionClass}
          aria-checked={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
