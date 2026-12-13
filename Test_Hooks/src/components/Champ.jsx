import React from 'react'

function Champ() {
   
    const [produit, setProduit] = React.useState({id:'',nom:'',prix:'',quantite:''})
    const produitRef = React.useRef({})

    const handleSubmit=(e)=>{
        e.preventDefault()
        
        setProduit({
            id:produitRef.current.id.value,
            nom:produitRef.current.nom.value,
            prix:produitRef.current.prix.value,
            quantite:produitRef.current.quantite.value
        })
        
    }

    React.useEffect(()=>{
         console.log(produit)
    },[produit])
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input ref={el=>{produitRef.current.id=el}} name='id' type='text' placeholder='Id'/>
            <input ref={el=>{produitRef.current.nom=el}} name='nom'  type='text' placeholder='Nom'/>
            <input ref={el=>{produitRef.current.prix=el}} name='prix' type='text' placeholder='Prix'/>
            <input ref={el=>{produitRef.current.quantite=el}}  type='text' placeholder='Quantité'/>
            <button type='submit'>Envoyer</button>
        </form>
    </div>
  )
}

export default Champ