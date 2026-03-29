import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState("");
  const [inputData, setInputData] = useState([]);
  const [focus, setFocus] = useState(false);
  const [cache, setCache] = useState({});

  

  const fetchData = async() => {
    if(cache[input]){
      setInputData(cache[input]);
      return;
    }
    try{
      const response = await fetch(`https://dummyjson.com/products/search?q=${input}`);
      const data = await response.json();
      console.log(data);
      setInputData(data?.products);
      setCache((prevCache) => ({ ...prevCache, [input]: data?.products }));
    }catch(error){
        console.error("Error fetching data:", error);
  }
  }

  useEffect(() => {
    const timer = setTimeout(fetchData, 350);
    return () => clearTimeout(timer);
  }, [input]);
  

  return (
    <div className="App">
      <h1>Auto Search</h1>
      <input type="text" value={input} 
      onChange={(e) => setInput(e.target.value)} 
      className='input-box' 
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      />
      {focus && (
        <div className='list'>
          {inputData.map((product) => {
            return <div className='list-item' key={product.id}>{product.title}</div>
          })}
        </div>
      )}
    </div>
  )
}

export default App
