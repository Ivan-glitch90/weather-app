import SearchBar from "./components/SearchBar";


function App(){
  return (
    <main>
      <h1>Forecast App</h1>
      <SearchBar onSearch={(city) => console.log(`"App received:", "${city}"`)} />
    </main>
  );
}

export default App;