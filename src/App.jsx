import { useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

  const [input, setInput] = useState("")
  const [selectedLang, setSelectedLang] = useState("hi")
  const [result, setResult] = useState("")
  console.log(selectedLang)

  const handleTranslate = async () =>{
    const options = {
        method: 'POST',
        url: 'https://google-translator9.p.rapidapi.com/v2',
        headers: {
          'x-rapidapi-key': '17f9724489msh4ee0d1d8f3f33cfp1151bdjsn6d4ed6d3dc8e',
          'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
          'Content-Type': 'application/json'
        },
        data: {
          q: `${input}`,
          source: 'en',
          target: `${selectedLang}`,
          format: 'text'
        }
      };

      try {
        const response = await axios.request(options);
        setResult(response.data?.data?.translations?.[Number(0)]?.translatedText)
      } catch (error) {
        console.error(error);
      }
  }
  return (
    <div className='w-full h-screen'>
      <div className='flex justify-center items-center flex-col mt-10'>
        <h1 className='text-2xl font-semibold italic'>Text Translator</h1>
        <textarea className='bg-gray-400 w-100 mt-3 min-h-30 p-4 text-slate-200 text-xl rounded-lg outline-none border border-gray-400 shadow-2xl cursor-pointer' onChange={(e)=>setInput(e.target.value)} name="" id=""></textarea>

        <textarea className='bg-gray-400 w-100 mt-3 min-h-30 p-4 text-slate-200 text-xl rounded-lg outline-none border border-gray-400 shadow-2xl cursor-pointer' value={result} readOnly></textarea>

      <div>
          <label htmlFor="options">Converted To </label>
        <select className='mt-3' onChange={(e)=> setSelectedLang(e.target.value)}>
          <option >Select</option>
          <option value="hi">Hindi</option>
          <option value="bn">Bengali</option>
        </select>
      </div>

        <button onClick={handleTranslate} className='bg-gray-700 mt-5 w-100 rounded-lg py-2 text-slate-200 cursor-pointer'>Translate</button>
      </div>

    </div>
  )
}

export default App