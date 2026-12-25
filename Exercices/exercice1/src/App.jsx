import React, { createContext } from 'react'
import ListeEtudiants from './etudiant/ListeEtudiants'
import FormEtudiant from './etudiant/FormEtudiant'
//Créer un contexte
export const EtudiantContext=createContext('EtudiantContext')

function App() {
  const [etudiants,setEtudiants]=React.useState([])
  return (
    <div>
      <EtudiantContext.Provider value={{etudiants,setEtudiants}}>
        <FormEtudiant></FormEtudiant>
        <ListeEtudiants></ListeEtudiants>
      </EtudiantContext.Provider>
    </div>
  )
}

export default App