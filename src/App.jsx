
import { Suspense } from 'react'
import './App.css'

import TheNav from './nav-componet/TheNav'
import PriceOption from './PriceingOption/priceOption'
import ResulDate from './componet/ResulDate';


// const PricePromise = fetch('/public/priceDate.json').then(res=>res.json())
const PricePromise = fetch('/public/priceDate.json').then(res=> res.json());


function App() {
 

  return (
    <>
    <header>
        <TheNav></TheNav>
       
    </header>

    <main>
    
      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <PriceOption PricePromise={PricePromise}>

        </PriceOption>
      </Suspense>


     <ResulDate></ResulDate>

    </main>
    

   

     

      

   
    </>
  )
}

export default App
