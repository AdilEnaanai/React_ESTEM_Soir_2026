import React from 'react'

function Etudiant({etudiant}) {
  return (
    <tr>
        <td>{etudiant.id}</td>
        <td>{etudiant.nom}</td>
        <td>{etudiant.note}</td>
        <td>{(etudiant.note>=10)?"Admis":"Ajourné"}</td>
    </tr>
  )
}

export default Etudiant