import express from 'express'
import path from 'path'
import url from 'url'


export class Server {

    private app = express()
    private readonly port: number
    private readonly publicPath: string

    constructor(port: number, publicPath: string) {
        this.port = port
        this.publicPath = publicPath
    }

    async start() {

        this.app.use(express.static(this.publicPath))

        this.app.use('/', (req, res) => {
            const indexPath = path.join(
                __dirname + 
                `../../../${this.publicPath}/index.html`)

            res.sendFile(indexPath)
        })

        this.app.listen(this.port, () => console.log('Server running on port ' + this.port))
    }
}