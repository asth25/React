import React from 'react'
import {Bookmark} from 'lucide-react'

const App = () => {
  return (
    <div className='parent'>
      <div className="card">
        <div className="top">
          <img src="https://imgs.search.brave.com/cSGw_fGTMAWpTLl0Hxxd-bs68RaucqEzdr3eGo6lWnA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9hbWF6/b24tbG9nby1lZGl0/b3JpYWwtaWxsdXN0/cmF0aXZlLXdoaXRl/LWJhY2tncm91bmQt/ZXBzLWRvd25sb2Fk/LXZlY3Rvci1qcGVn/LWJhbm5lci1haS1h/bWF6b24tbG9nby1l/ZGl0b3JpYWwtaWxs/dXN0cmF0aXZlLTIw/ODMyOTEwNy5qcGc" alt="" />
          <button>Save <Bookmark /></button>
        </div>
        <div className="center">hey</div>
        <div className="bottom"></div>
      </div>
    </div>
  )
}

export default App
