import { useState } from 'react';

const examples = [
  { id: 1, name: 'Pixel' }, { id: 2, name: 'Volt' }, { id: 3, name: 'QuartzDB' },
];
const selectAll = 'SELECT * FROM projects;';

export function SqlDemo() {
  const [rows, setRows] = useState(examples);
  const [query, setQuery] = useState(selectAll);
  const [result, setResult] = useState(examples);
  const [message, setMessage] = useState('3 sample rows');
  const next = Math.max(...rows.map(row => row.id)) + 1;
  const presets = [
    ['Select all', selectAll],
    ['Look up ID 2', 'SELECT * FROM projects WHERE id = 2;'],
    ['Insert row', "INSERT INTO projects VALUES (" + next + ", 'Demo " + next + "');"],
  ];

  function run(text: string) {
    setQuery(text);
    const sql = text.trim().replace(/;$/, '').trim();
    const read = /^select\s+\*\s+from\s+projects(?:\s+where\s+id\s*=\s*(\d+))?$/i.exec(sql);
    const add = /^insert\s+into\s+projects\s+values\s*\(\s*(\d+)\s*,\s*'([^']{1,40})'\s*\)$/i.exec(sql);
    if (read) {
      const output = read[1] ? rows.filter(row => row.id === Number(read[1])) : rows;
      setMessage(output.length + (output.length === 1 ? ' row' : ' rows'));
      setResult(output);
    } else if (add && Number.isSafeInteger(Number(add[1])) && Number(add[1]) < 1000000) {
      const id = Number(add[1]);
      if (rows.some(row => row.id === id)) {
        setMessage('That ID already exists. Choose another key.');
        return;
      }
      const updated = [...rows, { id, name: add[2] }];
      setRows(updated);
      setResult(updated);
      setMessage('Added a row to this temporary table.');
    } else {
      setMessage('Try one of the examples. Use a numeric ID up to six digits and a name up to 40 characters.');
    }
  }

  return <div className="demo-box">
    <div className="demo-controls">
      {presets.map(([name, sql]) => <button key={name} onClick={() => run(sql)}>{name}</button>)}
    </div>
    <form className="grid gap-2" onSubmit={e => { e.preventDefault(); run(query); }}>
      <label htmlFor="sql-input">Sample SQL</label>
      <textarea id="sql-input" className="font-mono border-2 border-ink rounded-lg p-2 text-sm w-full" rows={2}
        value={query} onChange={e => setQuery(e.target.value)} spellCheck={false} />
      <button className="justify-self-start" type="submit">Run query</button>
    </form>
    <output>{message}</output>
    <div className="max-h-36 overflow-auto">
      <table><thead><tr><th>id</th><th>name</th></tr></thead>
        <tbody>{result.map(row => <tr key={row.id}><td>{row.id}</td><td className="break-all">{row.name}</td></tr>)}</tbody>
      </table>
    </div>
  </div>;
}
