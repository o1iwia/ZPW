import './App.css'

function App() {
  const imie = "Baltzar";
  const rok = new Date().getFullYear();

  return (
    <div>
      <h1>moja pierwsza apk w react</h1>
      <p>czesc, {imie}!</p>
      <p>mamy rok {rok}.</p>
      <p>2+2={2+2}</p>
    </div>
   )
}

export default App
