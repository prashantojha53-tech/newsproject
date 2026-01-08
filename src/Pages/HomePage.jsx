import React, { useEffect, useState } from 'react'
import NewsItem from '../Components/NewsItem'
import { useSearchParams } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component'
export default function HomePage() {

  let [articles , setArticles]= useState([])
  let [totalResults , setTotalResults]= useState(0)
  let [page,setPage]=useState(1)

   let [q,setQ] = useState("All")
       let [language,setLanguage] = useState("hi")
      let [searchParams]=useSearchParams()
  

  async function getAPIData(q,language) {
    let response = await fetch (`https://newsapi.org/v2/everything?q=${q}&language=${language}&sortBy=publishedAt&apiKey=c2ad6fb3e89a4ad39238bf4fbaf1cc38`)
    response = await response.json()
     if (response.status==="ok"){
      setArticles(response.articles)
      setTotalResults(response.totalResults)
     }
  }

    async function fetchMoreData(){
     setPage(page+1)
       let response = await fetch (`https://newsapi.org/v2/everything?q=${q}&language=${language}&page=${page}&pageSize=24&sortBy=publishedAt&apiKey=c2ad6fb3e89a4ad39238bf4fbaf1cc38`)
    response = await response.json()
     if (response.status==="ok"){
      setArticles(articles.concat(response.articles))
     
     }}
 useEffect(()=>{
  let q = searchParams.get("q")?? "All"
   let language= searchParams.get("language") ?? "hii"
      setQ(q)
      setLanguage(language)

      getAPIData(q,language)
       },[searchParams])

  return (
    <div className='container-fluid my-3  '>
      <h5 className='bg-secondary text-light text-center p-2 text-capitalize'>{q} News Articles </h5> 
       <InfiniteScroll
       dataLength={articles.length}
       next={fetchMoreData}
       hasMore={articles.length < totalResults}
    // loader={<h4>Loading...</h4>}
    
      ></InfiniteScroll>
    <div className='row'>
      {
        articles.map((item, index)=>{
          return <NewsItem
          key={index}
          title ={item.title}
          description = {item.description}
          url = {item.url}
          pic = {item.urlToImage?item.urlToImage:"/images/noimage.png"}
          date= {item.publishedAt}
          source= {item.source.name}
          />
        }
        )

      }
    </div>
    </div>
  )
}
 