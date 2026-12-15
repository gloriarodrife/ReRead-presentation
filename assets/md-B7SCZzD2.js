import{n as e}from"./rolldown-runtime-CGguqr29.js";import{Ct as t,St as n,xt as r}from"./ReRead-presentation-B72uI4hf.js";import{C as i,I as a,Y as o,h as s,ht as c,m as l,t as u,v as d,vt as f}from"./modules/vue-BuTdk9SS.js";import{n as p,t as m}from"./slidev/default-D9jAHWa0.js";var h;function g(){return(g=e((()=>{u(),p(),n(),h={__name:`slides.md__slidev_5`,setup(e){let{$slidev:n,$nav:u,$clicksContext:p,$clicks:h,$page:g,$renderContext:_,$frontmatter:v}=t();return p.setup(),(e,t)=>(a(),s(m,f(i(c(r)(c(v),4))),{default:o(()=>[...t[0]||=[l(`p`,null,[l(`span`,{class:`reread-badge reread-badge-olive mb-3`},`Architecture`)],-1),l(`h1`,null,[d(`Project `),l(`span`,{class:`reread-olive`},`Structure`)],-1),l(`div`,{class:`grid grid-cols-12 gap-5 mt-3 items-start`},[l(`div`,{class:`col-span-5 reread-card border-t-4 border-[#66734e] p-3.5`},[l(`div`,{class:`font-bold text-xs reread-olive mb-2`},`Repository Layout`),l(`pre`,{class:`text-[10.5px] leading-tight font-mono bg-[#faf8f3] p-2.5 rounded border border-[#e4dfd2]`},`ReRead/
├── .gitignore
├── api/
│   ├── db.php & env.php
│   ├── books.php / book_requests.php
│   ├── login.php / register.php / ...
│   ├── profile.php / seller.php
│   ├── messages.php / upload_cover.php
│   └── index.php
├── client/
│   ├── index.html & vite.config.js
│   ├── package.json
│   └── src/
│       ├── App.jsx & main.jsx
│       ├── components/ (Navbar, BookCard, ...)
│       ├── pages/ (Home, BookDetail, ...)
│       ├── services/api.js
│       ├── constants/subjects.js
│       └── styles/ (global.css, ...)
└── images/ (book covers)`)]),l(`div`,{class:`col-span-7 flex flex-col gap-4`},[l(`div`,{class:`reread-card border-t-4 border-[#b85d38] bg-[#f6e7df] p-5`},[l(`h3`,{class:`font-bold text-base mb-3 reread-accent`},`📁 Single Repo`),l(`ul`,{class:`text-sm space-y-3 list-disc ml-4`},[l(`li`,null,[l(`strong`,null,[l(`code`,null,`api/`),d(` (PHP + MariaDB):`)]),d(` REST endpoints returning JSON (auth, books, requests, messages, profile, image uploads) + `),l(`code`,null,`.env`),d(` / PDO connection.`)]),l(`li`,null,[l(`strong`,null,[l(`code`,null,`client/`),d(` (React + Vite):`)]),d(` SPA frontend with a Vite dev proxy forwarding `),l(`code`,null,`/api`),d(` requests to PHP.`)]),l(`li`,null,[l(`strong`,null,[l(`code`,null,`images/`),d(`:`)]),d(` Stores uploaded textbook cover photos.`)])])]),l(`div`,{class:`reread-card-olive text-sm flex items-center gap-3 p-3.5`},[l(`span`,{class:`text-xl`},`💡`),l(`span`,null,`Clean structure = faster collaboration.`)])])],-1)]]),_:1},16))}}})))()}function _(){return(_=e((()=>{g()})))()}_();export{h as default};