import Header from '../components/Header.jsx';
import './PageNotFound.css'
function PageNotFound() {
    return(
        <>
         <title>404 Page Not Found</title>
         <link rel="icon" type="image/svg+xml" href="home-favicon.png" />
        <Header />
        <div className="not-found-message">
        <h1>Page Not Found</h1>
        </div>
     
        </>
    )
}
export default PageNotFound;