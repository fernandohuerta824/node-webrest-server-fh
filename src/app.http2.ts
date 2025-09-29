import { readFileSync } from 'fs'
import http2 from 'http2'


const server = http2.createSecureServer({
    key: readFileSync('./keys/server.key'),
    cert: readFileSync('./keys/server.crt')
}, (req, res) => {
    console.log(req.url)

    if(req.url === '/') {
        res.writeHead(200, { 'content-type': 'text/html' })
        const htmlFile = readFileSync('./public/index.html', 'utf-8')
        return res.end(htmlFile)
    }

    if(req.url === '/login' && req.method === 'GET') {
        res.writeHead(200, { 'content-type': 'text/html' })
        const htmlFile = readFileSync('./public/login.html', 'utf-8')
        return res.end(htmlFile)
    }

    if(req.url === '/css/styles.css') {
        res.writeHead(200, { 'content-type': 'text/css' })
        const cssFile = readFileSync('./public/css/styles.css')
        return res.end(cssFile)

    }

    if(req.url === '/js/app.js') {
        res.writeHead(200, { 'content-type': 'application/js' })
        const jsFile = readFileSync('./public/js/app.js')
        return res.end(jsFile)

    }

    res.write('<h1>Not Found</h1>')
    res.end()

})

server.listen(3000, () => console.log('Server running on port 3000'))