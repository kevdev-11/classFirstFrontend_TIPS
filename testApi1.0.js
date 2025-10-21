import express from 'express'

export const app = express()
app.use(express.json())

app.get('/items', (req, res) => {
    return res.json(items)
})

app.get('/items/:id', (req, res)=>{
    const { id } = req.params
    const itemFound = items.find(item => item.id === Number(id))
    // itemFound() verificar

    return res.json(itemFound)
})

app.post('/items', (req, res)=>{
    const { content } = req.body // encuentra el contenido del body
    const newId = items.length + 1 // crea un nuevo ID a partir del contenido ya establecido desde el req.body y genera un nuevo ID que es consecutivo al último conocido.
    const newItem = {id: newId, content} // crea un nuevo item luego del último contenido del array
    items.push(newItem) // introduce tanto el contenido con su ID dentro de los items
    return res.json(newItem) // devuelve el objeto con el arreglo de items + el nuevo item creado
})

app.put('/items/:id', (req, res)=>{
    const {id} = req.params // encuentra el id del item por parámetro
    const {content} = req.body // ecuentra el contenido del body
    const itemFound = items.find(item => item.id ===Number(id)) // encuentra el id del item que sea igual al id del parámetro y lo guarda en itemFound
    itemFound.content = content // luego de estar guardado y match con el id, actualiza el contenido con el contenido del body
    return res.json(itemFound) // devuelve el contenido actualizado?
    
})

app.delete('/items/:id', (req, res)=>{
    const {id} = req.params
    const itemIndex = items.findIndex(item => item.id === id)
    items.splice(itemIndex, 1)
    return res.status(200).json()
})

