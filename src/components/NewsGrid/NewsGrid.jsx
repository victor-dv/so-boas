import { NewsCard } from "../NewsCard/NewsCard"
import "./NewsGrid.css"

const newList = [{
  id: 1,
  title: "Brasil conquista primeira medalha de outro nas olimpiadas",
  summary: "Atleta brasileiro bate recorde mundial na natação e leva o país ao pódio",
  category: "esporte",
  image: "https://i0.wp.com/jornalgrandebahia.com.br/wp-content/uploads/2021/08/Bruno-Fratus-20210731.jpg?fit=2400%2C1600&ssl=1"
},
{
  id: 2,
  title: "Brasil conquista primeira medalha de outro nas olimpiadas",
  summary: "Atleta brasileiro bate recorde mundial na natação e leva o país ao pódio",
  category: "esporte",
  image: "https://i0.wp.com/jornalgrandebahia.com.br/wp-content/uploads/2021/08/Bruno-Fratus-20210731.jpg?fit=2400%2C1600&ssl=1"
},
{
  id: 3,
  title: "Brasil conquista primeira medalha de outro nas olimpiadas",
  summary: "Atleta brasileiro bate recorde mundial na natação e leva o país ao pódio",
  category: "esporte",
  image: "https://i0.wp.com/jornalgrandebahia.com.br/wp-content/uploads/2021/08/Bruno-Fratus-20210731.jpg?fit=2400%2C1600&ssl=1"
},
{
  id: 4,
  title: "Brasil conquista primeira medalha de outro nas olimpiadas",
  summary: "Atleta brasileiro bate recorde mundial na natação e leva o país ao pódio",
  category: "esporte",
  image: "https://i0.wp.com/jornalgrandebahia.com.br/wp-content/uploads/2021/08/Bruno-Fratus-20210731.jpg?fit=2400%2C1600&ssl=1"
},
{
  id: 5,
  title: "Brasil conquista primeira medalha de outro nas olimpiadas",
  summary: "Atleta brasileiro bate recorde mundial na natação e leva o país ao pódio",
  category: "esporte",
  image: "https://i0.wp.com/jornalgrandebahia.com.br/wp-content/uploads/2021/08/Bruno-Fratus-20210731.jpg?fit=2400%2C1600&ssl=1"
},
{
  id: 6,
  title: "Brasil conquista primeira medalha de outro nas olimpiadas",
  summary: "Atleta brasileiro bate recorde mundial na natação e leva o país ao pódio",
  category: "esporte",
  image: "https://i0.wp.com/jornalgrandebahia.com.br/wp-content/uploads/2021/08/Bruno-Fratus-20210731.jpg?fit=2400%2C1600&ssl=1"
}
]

export function NewsGrid() {
  return (
    <div className="news-grid">
      <div className="news-header">
        <h2>Todas as notícias</h2>
        <span>{newList.length}notícias</span>
      </div>
      <div className="news-cards">
        {
          newList.map((news) => (
            <NewsCard news = {news}/>
          ))
        }
      </div>
    </div>
  )
}