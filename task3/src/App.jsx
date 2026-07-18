import Header from "./components/Header";
import Profilecard from "./components/ProfileCard";
import ArticleCard from "./components/ArticleCard";
import ProductCard from "./components/Productcard";
import Footer from "./components/Footer";


function App() {
 
  return (
    <>
      <h1>Building Static Components</h1>
      <Header />
      <Profilecard/>
      <ArticleCard/>
      <ProductCard/>
      <Footer/>
    </>
  )
}

export default App
