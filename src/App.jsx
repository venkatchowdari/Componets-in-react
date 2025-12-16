import Header from "./Header";
import Footer from "./Footer.jsx";
import Cars from "./Cars.jsx";

function App(){

  //This react app consists of the componets which can be reused and replace or change the place of the componet

  return(
    <>
      <Header/>
      <br /><hr />
      <Cars/>
      <Cars/>
      <br /><hr />
      <Footer/>
    </>
  );

}

export default App