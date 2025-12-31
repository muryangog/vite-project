function App() {
  const name = "gael";
  return (
    <div className="">
      <button className="btn btn-accent">test</button>
      <h1>bonjour {name} </h1>
      <h1>{Addit()}</h1>
    </div>
  );
}
export default App;
function Addit() {
  let a = 2;
  let b = 6;
  return (
    <div>
      <h1>la somme de a et b est {a + b}</h1>
    </div>
  );
}
function multiplication() {
  let d = 3;
  let e = 6;
  return <div></div>;
}
function name(params: type) {}
