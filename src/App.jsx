import { useState } from 'react'
import Header from "./Header"
import { languages } from './Js-Files/languages'
import { words } from './Js-Files/words'
import { getFarewellText } from './Js-Files/utils'
import {clsx} from 'clsx'

function App() {

  const[currentWord,setCurrentWord] = useState(getWord())
  const[guessedLetters,setGuessedLetters] = useState([])

  const letters = 'abcdefghijklmnopqrstuvwxyz'

  
  const wrongGuessedCount = guessedLetters.filter(l => !currentWord.includes(l)).length
  const gameWon = currentWord.split("").every(letter => guessedLetters.includes(letter))
  const gameLost = wrongGuessedCount >= languages.length - 1
  const gameOver =  gameLost || gameWon
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessWrong = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)
    
  function getWord(){
    const randomNumber = Math.floor(Math.random() * words.length)
    return words[randomNumber]
  }


   function resetGame(){
    setGuessedLetters([])
    setCurrentWord(getWord())
   }

  function gameStatus(){
    if(!gameOver && isLastGuessWrong){
      return <p>"{getFarewellText(languages[wrongGuessedCount - 1].name)}"</p>;
    }

    if(gameWon){
      return(
        <>
      <h2> You Win!</h2>
      <p>Will Done 🎊</p>
      </>
      )
    }else if(gameOver){
      return (
        <> <h2>Game Over!</h2>
         <p> You lose better start learning assembly</p> </>
      )
    }

    return null;
  }
  

  const LanguagesElements = languages.map((langauge,index) => {
    const styles = {
      color: langauge.color,
      backgroundColor: langauge.backgroundColor
    } 

    const className = clsx("language", {
      lost: index < wrongGuessedCount
    })
    return (
    <span key={langauge.name}style={styles} className={className}> 
      {langauge.name}
    </span> 
    )
  })


  const wordLetters = currentWord.split("").map(letter=>{
    return (
    <span className={clsx('word-letter',{
      correctLetters: gameLost && !guessedLetters.includes(letter)
    })}>
      {gameOver ? letter.toUpperCase() : guessedLetters.includes(letter) && letter.toUpperCase()}
    </span>
    )
  })



  function handleGuessedLetters(letter){
    setGuessedLetters(prev=> (
      guessedLetters.includes(letter) ? prev : [...prev,letter]
    ))
  }

  const keyboardElements = letters.split("").map(letter => {
    const isGuessed = guessedLetters.includes(letter)
    const isExist = currentWord.split("").includes(letter)
    const isWrong = !isExist && isGuessed
    const isCorrect = isExist&& isGuessed
    const className = clsx('letter',{
      wrong: isWrong,
      correct: isCorrect
    })
    return (
      <button key={letter} className={className} disabled={gameOver?true:false} onClick={()=> handleGuessedLetters(letter)}>
        {letter.toUpperCase()}
      </button>
    )
  })

  return (
    <>
      <Header />
      <main>

      <section className = {clsx('game-status',{
          won: gameWon,
          lost: gameLost,
          farewell: isLastGuessWrong && !gameOver
      })}>
        {gameStatus()}
      </section>

      <section className='languages'>
        {LanguagesElements}
      </section>

      <section className='word'>
        {wordLetters}
      </section>

      <section className='keyboard-elements'>
        {keyboardElements}
      </section>
      
      { (gameOver || gameWon) && <button className='newGame-btn' onClick={resetGame}> New Game </button>}
      </main>
    </>
  )
}

export default App
