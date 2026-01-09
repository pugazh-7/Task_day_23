import React from 'react'
import HideShow from './components/HideShow'
import Counter from './components/Counter'
import GreetingSwitcher from './components/GreetingSwitcher'
import AddRandam from './components/AddRandam'
import UseProfile from './components/UseProfile'
import MoviesList from './components/MoviesList'

const App = () => {
  return (
    <>
    <HideShow/>
    <Counter/>
    <GreetingSwitcher/>
    <AddRandam/>
    
    <UseProfile />
    <MoviesList />

    </>
  )
}

export default App