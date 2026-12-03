import { useState } from "react";

//this is a COMPONENT, a PROP is the argument of the COMPONENT. COMPONENT = function in React {prop_inside_this_->:_{}}
function SearchBar({ onSearch }) {

  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanCity = text.trim();
    if (cleanCity === "") {
      return;
    }
    onSearch(cleanCity);
  };
  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input aria-label="City name"
        type="text"
        placeholder="Search for a city..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );


}


export default SearchBar;
