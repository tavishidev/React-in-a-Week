
function App() {
   const name="Tavishi Singh";
   const age=20;
   const profession="student";

   const current_yr=2026;
   const today=new Date();
   const currentHour= new Date().getHours();

   let greeting;
   if(currentHour < 12) {
    greeting="Good Morning";
   }else if(currentHour < 18){
    greeting="Good Afternoon";
   }else{
    greeting="Good Evening";
   }
  

  return (
    <>
    <section>
      <article>
    <h1> {greeting},{name}</h1>
<br></br>
    <h2>personal information:</h2>
    <p>name ={name}</p>
    <p>age={age}</p>
    <p>profession={profession}</p> 
      </article>            
<article>

  <br></br>
    <h2> Calculations</h2> 
    <p> today's date:{today.toLocaleDateString()}</p>
    <ul>
       <li>birthyr:{current_yr-age} </li>
       <li>days_Lived:{age * 365}</li>
    </ul>
    </article>
    <br></br>
    <article>
        <h2>Template Literal Example</h2>
        <p>{`My name is ${name}. I am ${age} years old and i am an ${profession}.`}</p>
        </article>
      </section>  
    </>
     
    );
  }



export default App;
