import React from 'react'
import ListeProduits from './components/ListeProduits'
import FormProduit from './components/FormProduit'
import { createContext } from 'react'

export const ProduitContext=createContext('ProduitContext')
function App() {
  const [produits, setProduits] = React.useState([])
  return (
    <ProduitContext.Provider value={{produits, setProduits}}>  
      <FormProduit></FormProduit>
      <ListeProduits></ListeProduits>
    </ProduitContext.Provider>
  )
}

export default App