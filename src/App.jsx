import { useState } from 'react'

const Button = ({onClick, text}) => {
  return (
    <button onClick={onClick}>
      {text}
    </button>
  )
}

const AnecdoteDisplay = ({title, anecdote, votes, onVote, onNext, showButtons}) => {
  return (
    <div>
      <h2>{title}</h2>
      <p>{anecdote}</p>
      <p>has {votes} votes</p>
      {showButtons && (
        <>
          <Button onClick = {onVote} text= "vote" />
          <Button onClick = {onNext} text= "next anecdote" />
        </>
      )}
    </div>
  )

}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software projecty makes it later',
    'The first 90 percent of the code accounts for the first 10 percent of the development time... The remaining 10 percent of the code accounts for the other 90 percent of the develpment time.',
    'Any fool can write code that a computer can understand. Good programers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState (new Array(anecdotes.length).fill(0)) // estado para almazenar los votos de cada anecdota

  //funcion para tener anecdotas aleatorias
  const nextAnecdote = () => {
    const randomIndex = Math.floor(Math.random() * anecdotes.length)
    setSelected(randomIndex)
  }

  //funcion para votar
  const voteAnecdote = () => {
    const newVotes = [...votes] //copia del array
    newVotes[selected] += 1 //incrementa el voto de la anecdota actual
    setVotes(newVotes)    // actualiza el estado
  }

  //la anecdota mas votada
  const findMostVoteAnecdote = () => {
    const maxVotes = Math.max(...votes)
    const mostVoteIndex = votes.indexOf(maxVotes)
    return {
      anecdote: anecdotes[mostVoteIndex],
      votes: maxVotes
    }
  }

  const mostVoted = findMostVoteAnecdote()
  
  return (
    <div>
      <AnecdoteDisplay
        title="Anecdote of the day"
        anecdote={anecdotes[selected]}
        votes={votes[selected]}
        onVote={voteAnecdote}
        onNext={nextAnecdote}
        showButtons={true}
      />

      <AnecdoteDisplay
        title="Anecdote with most votes"
        anecdote={mostVoted.anecdote}
        votes={mostVoted.votes}
        showButtons={false}
      />
    </div>
  )
}

export default App
