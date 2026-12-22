export const InvalidControls = () => (
  <div>
    <button>save</button>
    <button type="submit">send</button>
    <input type="text" placeholder="name" />
    <input type="checkbox" />
    <input type="radio" name="choice" />
    <input type="range" min={0} max={10} />
    <select>
      <option>one</option>
    </select>
    <textarea rows={3} />
  </div>
);
