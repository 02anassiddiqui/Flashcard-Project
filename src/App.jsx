import GridBoard from "./components/GridBoard"

function App() {
 

  return (
    <div className="w-1/2 mx-auto pt-16">
      <h1 className="bg-white text-center text-2xl font-medium text-fuchsia-900 rounded-lg py-2 mb-10">Memory Game</h1>
      <GridBoard />
    </div>
  )
}

export default App
