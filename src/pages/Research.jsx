import NavBar from "../components/NavBar"
import Posts from "../components/Posts"

const Research = () => {
  return (
    <>
      <NavBar />
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <Posts />
        </div>
      </div>
    </>
  )
}
export default Research