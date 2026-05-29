const express = require('express');


const server = express();

server.use(express.json())
// server.use(express.json())

const musicas = ['Run', 'Gimme Love', 'Like Him', 'Creep', '(in)felizmente pra ela']

// full list
server.get('/', (req, res) => {
    
    if(!musicas) {
        return res.status(404).json({
            error: "Page not Found X ^ X",
            status: 404
        })
    }
    return res.json(musicas)
})

// reading an especific item on the list
server.get('/:id', (req, res) => {
    const {id} = req.params
    const musica = musicas[id]

    
    if(!musica) { 
        return res.status(404).json({
            "error": "Musica não encontrada",
            "status": 404
        })        
    }
    return res.json(musica)
})

// posting a new item on the list
server.post('/', (req, res)=> {
    const {name} = req.body

    musicas.push(name);

    return res.json(musicas)
} )


// updating items on list
server.put('/:id', (req, res) => {
    const {id} = req.params;
    const {name} = req.body;

    musicas[id] = name

    return res.json(musicas)
})

server.delete('/:id', (req, res)=> {
    const {id} = req.params;

    musicas.splice(id, 1);

    return res.json(musicas);
})

server.listen(3000, console.log('funcionou'))