import React from 'react'
import '../styles/carte-abonne.css'

function ClientCard({client}) {
  return (
    <div className='carte-abonne'>
        <h2>{client.nom}</h2>
        <p>Compteur: {client.compteur}</p>
        <p>ville: {client.ville}</p>
        <p>Consommation: {client.consommation}</p>
        <p>Réseau: {client.reseau}</p>
    </div>
  )
}

export default ClientCard