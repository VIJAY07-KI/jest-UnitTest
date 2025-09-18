import Image from "next/image";
import Home from "./Components/Home";
import NotesForm from "./Components/NotesForm";
import Todo from "./Components/TodoAndPhoto";

export default function Landing() {
  return(
    <div className="flex justify-center mt-8"><h1 className="text-4xl font-bold">
      <Home/></h1>
      
      <NotesForm/>
      <Todo/>
     
      </div>
    
  )
  

}
