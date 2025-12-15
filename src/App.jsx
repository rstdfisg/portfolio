import { useState } from 'react'
import { TypeAnimation } from 'react-type-animation';
import Header from './components/header';

function App() {
  const [theme, setTheme] = useState("")

  return (
    <>
      <Header/>
      <div className="bg-black w-full h-screen"></div>
      <TypeAnimation
      sequence={[
        'One', // Types 'One'
        1000, // Waits 1s
        'Two', // Deletes 'One' and types 'Two'
        2000, // Waits 2s
        'Two Three', // Types 'Three' without deleting 'Two'
        () => {
          console.debug('Sequence completed');},
      ]}
        wrapper="span"
        cursor={true}
        repeat={Infinity}
        style={{ fontSize: '2em', display: 'inline-block' }}
      />
    </>
  )
}

export default App
