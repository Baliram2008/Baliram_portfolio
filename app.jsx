import React, { useEffect, useRef } from "react";
import "./App.css";

export default function App() {

  const coreRef = useRef(null);


  useEffect(()=>{

    const move = (e)=>{

      const core = coreRef.current;

      if(!core) return;


      const x =
      (window.innerWidth/2 - e.clientX)/40;


      const y =
      (window.innerHeight/2 - e.clientY)/40;


      core.style.transform =
      `
      rotateY(${x}deg)
      rotateX(${y}deg)
      `;

    };


    window.addEventListener(
      "mousemove",
      move
    );


    return ()=>{

      window.removeEventListener(
        "mousemove",
        move
      );

    };


  },[]);



  return (

    <>

<style>{`

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial,sans-serif;
}


body{

background:#050505;
color:white;

}


html{

scroll-behavior:smooth;

}



nav{

width:90%;
margin:25px auto;
padding:15px 30px;

display:flex;
justify-content:space-between;
align-items:center;

background:
rgba(255,255,255,.08);

backdrop-filter:blur(20px);

border-radius:50px;

}


.logo{

font-size:28px;
font-weight:bold;
color:#ff5a1f;

}


nav a{

color:white;
margin:15px;
text-decoration:none;

}



.hero{

width:90%;
min-height:80vh;

margin:auto;

display:flex;

align-items:center;

justify-content:space-between;

}



.left{

width:50%;

}


.small{

color:#ff5a1f;
font-size:22px;

}



h1{

font-size:70px;

}



span{

color:#ff5a1f;

}



p{

color:#aaa;
font-size:18px;
line-height:1.6;
margin-top:20px;

}



button{

margin-top:30px;

padding:15px 35px;

border:none;

border-radius:30px;

background:#ff5a1f;

color:white;

font-size:17px;

}





.scene{

width:350px;
height:350px;

display:flex;

align-items:center;
justify-content:center;

perspective:1000px;

}



.ai-core{

width:260px;
height:260px;

border-radius:50%;

background:

radial-gradient(
circle,
#fff,
#ff5a1f,
#111
);


box-shadow:

0 0 100px #ff5a1f;


animation:pulse 3s infinite;


position:relative;


transition:.3s;


}



.node{

position:absolute;

width:18px;
height:18px;

background:white;

border-radius:50%;

}


.node:nth-child(1){

top:30px;
left:120px;

}


.node:nth-child(2){

left:30px;
top:120px;

}


.node:nth-child(3){

right:30px;
top:120px;

}


.node:nth-child(4){

bottom:30px;
left:120px;

}



@keyframes pulse{

50%{

scale:1.1;

}

}



section{

width:90%;
margin:100px auto;

}



.title{

font-size:45px;

margin-bottom:40px;

}



.cards{

display:grid;

grid-template-columns:
repeat(auto-fit,minmax(250px,1fr));

gap:25px;

}



.card{

padding:30px;

background:
rgba(255,255,255,.08);

border-radius:25px;

transition:.4s;

}



.card:hover{

transform:translateY(-15px);

}



.card h2{

color:#ff5a1f;

}




input,textarea{

width:100%;

padding:15px;

margin:10px 0;

background:#111;

border:1px solid #333;

color:white;

border-radius:10px;

}



textarea{

height:150px;

}



footer{

text-align:center;

padding:30px;

color:#777;

}




@media(max-width:900px){


.hero{

flex-direction:column;

text-align:center;

}


.left{

width:100%;

}


h1{

font-size:45px;

}


}

`}</style>




<nav>

<div className="logo">
Baliram.
</div>


<div>

<a href="#skills">
Skills
</a>

<a href="#projects">
Projects
</a>

<a href="#contact">
Contact
</a>


</div>

</nav>





<div className="hero">


<div className="left">


<div className="small">

Hello, I'm Baliram

</div>



<h1>

AI/ML Engineer

<br/>

<span>
&
</span>

Web Developer

</h1>


<p>

Building AI systems,
LLM applications and
modern web apps using
Python, ML and React.

</p>


<button>

View Projects

</button>



</div>





<div className="scene">


<div 
className="ai-core"
ref={coreRef}
>


<div className="node"/>

<div className="node"/>

<div className="node"/>

<div className="node"/>


</div>


</div>



</div>





<section id="skills">


<h1 className="title">
Skills
</h1>


<div className="cards">


<div className="card">

<h2>
Frontend
</h2>

<p>
React.js<br/>
JavaScript<br/>
HTML<br/>
CSS
</p>

</div>


<div className="card">

<h2>
Backend
</h2>

<p>
Node.js<br/>
Express<br/>
Database
</p>

</div>


<div className="card">

<h2>
AI/ML
</h2>

<p>
Python<br/>
Machine Learning<br/>
LLM<br/>
RAG
</p>

</div>


</div>


</section>






<section id="projects">

<h1 className="title">
Projects
</h1>


<div className="cards">


<div className="card">

<h2>
AI Chatbot
</h2>

<p>
Python + LLM + RAG
</p>

</div>



<div className="card">

<h2>
ML System
</h2>

<p>
TensorFlow + Python
</p>

</div>


</div>

</section>






<section id="contact">


<h1 className="title">
Contact
</h1>


<div className="card">

<input placeholder="Name"/>

<input placeholder="Email"/>

<textarea placeholder="Message"/>


<button>
Send
</button>


</div>


</section>



<footer>

© 2026 Baliram AI/ML Engineer

</footer>



</>

  );
}