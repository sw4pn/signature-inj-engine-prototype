import "./App.css";
import Editor from "./modules/Editor";

function App() {
  return (
    <div className="min-h-screen">
      <header className="h-16 flex items-center px-6 bg-white text-slate-700 font-semibold shadow-sm">
        BoloSign – Signature Injection Engine
      </header>
      <main className="">
        <Editor />
      </main>
    </div>
  );
}

export default App;
