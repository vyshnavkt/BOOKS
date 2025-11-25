import { BrowserRouter, Routes, Route } from "react-router-dom";

import Bookks from "./Component/Bookks";
import CreateBook from "./Component/Bookcreate";
import Navbar from "./Component/Navbar";
import BookUpdate from "./Component/Bookedit";


function App() {
  return (
   <div>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Bookks/>}/>
      <Route path="/books" element={<CreateBook/>}/>
      <Route path="/books/:id/update" element={<BookUpdate/>}/>



    </Routes>
    </BrowserRouter>
   </div>
  );
}

export default App;
