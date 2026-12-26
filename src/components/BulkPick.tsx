// DPF-06, CNB-02: who the Features of a bulk Create Features pop-up are assigned to (DP, IOCC and Content alike): one
// person for all, typed or picked, and changeable on each row to anyone with an email on the QMS-0025 board.
export function AssignAll({ id, person, email, people, onChange }: { id: string; person: string; email: string; people: { name: string; email: string }[]; onChange: (person: string) => void }) {
  return <>
    <label className="content-assignee">Assign all the Features to<input list={id} aria-label="Assign all the Features to" value={person} placeholder="Type a name or an email" autoFocus onChange={(event) => onChange(event.target.value)} /></label>
    <datalist id={id}>{people.map((entry) => <option key={entry.email} value={entry.name}>{entry.email}</option>)}</datalist>
    {person.trim() && <small className={email ? 'muted' : 'warning-text'}>{email ? `→ ${email}` : 'Not a name on QMS-0025: type their email.'}</small>}
  </>
}
export const noAssignee = 'Choose who the Features are assigned to (a name on QMS-0025, or an email), for all or on each row.'
export function PersonPick({ label, email, people, onPick }: { label: string; email: string; people: { name: string; email: string }[]; onPick: (email: string) => void }) {
  const known = people.some((person) => person.email === email)
  return <select aria-label={`Assigned to for ${label}`} value={email} onChange={(event) => onPick(event.target.value)}>
    {!email && <option value="">Choose a person…</option>}
    {email && !known && <option value={email}>{email}</option>}
    {people.map((person) => <option key={person.email} value={person.email}>{person.name}</option>)}
  </select>
}

// DPF-08, DPF-11: the Release Classification of one release in the DP / IOCC Create Features pop-up — the Epic's values,
// prefilled with the value detected from the release number (by the field's rules, DPF-10) and changeable; the hint
// under it says what was detected from which number.
export function ClassPick({ label, field, values, value, detected, version, onPick }: { label: string; field: string; values: string[]; value: string; detected: string; version: string; onPick: (value: string) => void }) {
  return <span>
    <select aria-label={`${field} of ${label}`} value={value} onChange={(event) => onPick(event.target.value)}>
      <option value="">— the Epic’s default —</option>
      {[...values, ...(value && !values.includes(value) ? [value] : [])].map((item) => <option key={item} value={item}>{item}</option>)}
    </select>
    {detected && <small className="muted">{detected === value ? `detected from ${version}` : `${detected} detected from ${version}`}</small>}
  </span>
}
