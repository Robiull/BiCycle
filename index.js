const http=require('http')
const url=require('url')
const fs=require('fs').promises
const bicycles=require('./data/data.json')
const replaceTemplate=require('./view/main/replaceTemplate')
const server=http.createServer(async(req,res)=>{

    const myURL=new URL(req.url,`http://${req.headers.host}/`)
    const pathname=myURL.pathname
    const id=myURL.searchParams.get('id')

    if(pathname==='/'){
        let html= await fs.readFile('./view/bicycles.html','utf-8')
        const allBicycle= await fs.readFile('./view/main/bicycleMain.html','utf-8')
        let allMainBicycle=''
        for(let index=0;index<6;index++){
            allMainBicycle+=replaceTemplate(allBicycle,bicycles[index])
        }
        html=html.replace(/<%AllBicycle%>/g,allMainBicycle)
        res.writeHead(200,{'Content-Type':'text/html'})
        res.end(html)
    }else if(pathname==='/bicycle' && id>=0 && id<=5){
        let html= await fs.readFile('./view/overview.html','utf-8')
        const bicycle=bicycles.find((el)=>el.id===id)
        html=replaceTemplate(html,bicycle)
        res.writeHead(200,{'Content-Type':'text/html'})
        res.end(html)
    }
    else if(/\.(png)$/i.test(req.url)){
        const image=await fs.readFile(`./public/images/${req.url.slice(1)}`)
        res.writeHead(200,{'Content-Type':'image/png'})
        res.end(image)
    }else if(/\.(css)$/i.test(req.url)){
        const css=await fs.readFile(`./public/css/index.css`)
        res.writeHead(200,{'Content-Type':'text/css'})
        res.end(css)
    }else if(/\.(svg)$/i.test(req.url)){
        const svg=await fs.readFile(`./public/images/icons.svg`)
        res.writeHead(200,{'Content-Type':'image/svg+xml'})
        res.end(svg)
    }else{
        res.writeHead(404,{'Content-Type':'text/html'})
        res.end('<div><h1>Page not Found</h1></div>')
    }
})
server.listen(3000)