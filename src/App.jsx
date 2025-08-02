import { useEffect, useState } from 'react'

function App() {
  // const [state, setState] = useState([])

  // useEffect(() => {
  //   fetch('https://dummyjson.com/quotes?limit=10')
  //     .then(response => response.json())
  //     .then(result => {
  //       setState(result.quotes) 
  //     })
  //     .catch(err => {
  //       alert("Error fetching quotes") 
  //       console.error(err)
  //     })
  // }, []) 

  // return (
  //   <div >
  //     <h1>Quotes</h1>
  //     <ul >
  //       {
  //         state.map((data, index) => (
  //           <li key={index}>
  //             "{data.quote}" — <strong>{data.author}</strong>
  //           </li>
  //         ))
  //       }
  //     </ul>
  //   </div>
  // )
// const[count,setCount]=useState(0)
// const countAdd=()=>{
//  setCount(prevCount=>prevCount+1)
// }
// const countSub=()=>{
//  setCount(prevCount=>prevCount-1)
// }
// return(
//   <div>
//     <p>{count}</p>
//     <button onClick={countAdd}>+</button>
//     <button onClick={countSub}>-</button>
//   </div>
// )


const[text,setText]=useState('')
const[texts,setTexts]=useState([])
const add=()=>{
  setTexts(preText=>[...preText,text])
}

return(
  <div>
    <input type="text" placeholder='enter text' onChange={e=>setText(e.target.value)} />
    <button onClick={add}>add</button>
    <ul>
      {
        texts.map((obj)=>(
          <li>{obj}</li>
        ))
      }
    </ul>
  </div>
)


}

export default App
