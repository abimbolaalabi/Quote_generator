import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const quotes = [
  "Believe you can and you’re halfway there.",
  "Great things never come from comfort zones.",
  "Push yourself, because no one else is going to do it for you.",
  "Success doesn’t come to you, you go to it.",
  "Little by little, a little becomes a lot."
];
 
const [quote, setQuote] = useState('')

useEffect(()=> {
  setQuote(quotes[0])
}, [])

 const newQuote = () => {
  const random = Math.floor(Math.random() * quotes.length)
  setQuote(quotes[random])
 }


  return (
    <div style={{height: "100vh", display:"flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
      <div style={{ display:"flex", justifyContent:"center", flexDirection: "column", alignItems: "center", width:"60%", height: "90%",  gap:"20px", border:"1px solid black"}}>
         <h3 style={{fontSize:"50px", display: "flex", textAlign: "center", marginBottom:"20px"}}>{quote}</h3>
      <button onClick={newQuote} style={{width: "20%", height:"40px", background:"pink", borderRadius:"5px", cursor: "pointer", border: "none",  marginBottom:"20px"}}>New Quote</button>
      <p style={{fontSize:"30px"}}>Total no of quotes: {quotes.length}</p>
      </div>
      
    </div>
  )
}

export default App
