
//Mini Project - 30-12-2025
//Task - 1 Personal Bio
// import PersonalBio from "./components/personal";

// function App() {
//     return (
//         <div>
//             <PersonalBio
//                 name="Bhuvaneswari"
//                 age={25}
//                 bio="I am a passionate web developer who enjoys creating user-friendly web applications."
//             />
//         </div>
//     );
// }

// export default App;


//Task -2 -  Greeting Message
//  import Greeting from "./components/Greeting";

//  function App() 
//  {
//      return (
//         <div>
//             <Greeting name="Bhuvaneswari" />
//         </div>
//     );
//    }

//export default App;

//Task - 3 Simple Counter
//  import Counter from "./components/Counter";

// function App() {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// }

// export default App;


//Task - 4 Hobby List
// import HobbyList from "./components/HobbyList";

// function App() {
//     const myHobbies = ["Reading", "Coding", "Traveling", "Music"];

//     return (
//         <div>
//             <HobbyList hobbies={myHobbies} />
//         </div>
//     );
// }
// export default App;


// //Mini project - 2nd day 
//Task - 5 - Welcome message 
// import WelcomeMessage from "./components/WelcomeMessage";

// function App() {
//   return (
//     <div>
//       <WelcomeMessage />
//     </div>
//   );
// }

// export default App;


// task - 6 Click counter
// import ClickCounter from "./components/ClickCounter";

// function App() {
//   return (
//     <div>
//       <ClickCounter/>
//     </div>
//   );
// }

//  export default App;

// task - 7 Show and Hide Text
// import ShowHideText from "./components/ShowHideText";

// function App() {
//   return (
//     <div>
//       <h2>Show / Hide </h2>
//       <ShowHideText />
//     </div>
//   );
// }

// export default App;





// task - 8 Class Component Timer
// import React from "react";
// import Timer from "./components/Timer";

// function App() {
//   return (
//     <div>
//       <Timer />
//     </div>
//   );
// }

// export default App;


// Mini Project : 3 
// Task :9 - Student List

// import StudentList from  "./components/StudentList";

// function App() {
//   return (
//     <div>
//       <StudentList />
//     </div>
//   );
// }

// export default App;

//Task - 10 Task Manager

// import TaskManager from "./components/TaskManager";

// function App() {
//   return (
//     <div>
//       <TaskManager />
//     </div>
//   );
// }

// export default App;

//Task - 11 - Greeting Message
// import GreetingMessage from "./components/GreetingMessage";

// function App() {
//   return (
//     <div>
//       <GreetingMessage />
//     </div>
//   );
// }

// export default App;

//Task - 12 - Numberfilter
// import NumberFilter from "./components/NumberFilter";

// function App() {
//   return (
//     <div>
//       <NumberFilter />
//     </div>
//   );
// }

// export default App;

//Mini Project - 4  - 08-01-2026
//Task - 13 - Login Form
// import LoginForm from "./components/LoginForm";

// function App() {
//   return (
//     <div>
//       <LoginForm />
//     </div>
//   );
// }

// export default App;


//Task - 13 - Dynamic todo list
// import DynamicTodo from "./components/DynamicTodo";

// function App() {
//   return (
//     <div>
//       <DynamicTodo />
//     </div>
//   );
// }

// export default App;

// // Task - 14 - contact form 
//  import ContactForm from "./components/ContactForm";
 
// function App() {
//   return (
//     <div style={{ padding: "20px" }}>
//        <ContactForm />
//       </div>
//   );
// }
// export default App;

//Task - 16 - subscription form
 
// import SubscriptionForm from "./components/SubscriptionForm";

// function App() {
//   return (
//     <div style={{ padding: "20px" }}>
      
      
//     <SubscriptionForm />
//     </div>
//   );
// }

// export default App;

//React Router Mini Project - 09-01-2026 - Mini Project - 17 -Simple Portfolio Website
//  import React from "react";
// import { Routes, Route, Link } from "react-router-dom";
// import Phome from "./components/Phome";
// import Pabout from "./components/Pabout";
// import Pcontact from "./components/Pcontact";


// function App() 
// {
//   return (
//     <div>
//     {/* Navigation Menu */}
//       <nav
//         style={{
//           display: "flex",
//           gap: "20px",
//           marginBottom: "30px",
//           fontSize: "20px",
//         }}
//       >
//         <Link to="/">Home</Link>
//         <Link to="/about">About</Link>
//         <Link to="/contact">Contact</Link>
//       </nav>

//       {/* Page Routes */}
//       <Routes>
//         <Route path="/" element={<Phome  />} />
//         <Route path="/about" element={<Pabout />} />
//         <Route path="/contact" element={<Pcontact />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;


//Mini Project - 18 - Navigation App
// import React from "react";
// import { NavLink, Routes, Route } from "react-router-dom";
// import Nhome from "./components/Nhome";
// import Nservices from "./components/Nservices";
// import Ncontact from "./components/Ncontact";

// function App() {
//   const linkStyle = ({ isActive }) => ({
//     marginRight: "20px",
//     fontSize: "22px",
//     textDecoration: isActive ? "underline" : "none",
//     color: isActive ? "red" : "purple",
//     fontWeight: isActive ? "bold" : "normal",
//   });

//   return (
//     <div style={{ fontFamily: "Poppins", padding: "20px" }}>
//       <h2>Task 2: Navigation App</h2>

//       {/* Navigation Menu */}
//       <nav style={{ marginBottom: "30px" }}>
//         <NavLink to="/" style={linkStyle}>Home</NavLink>
//         <NavLink to="/services" style={linkStyle}>Services</NavLink>
//         <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
//       </nav>

//       {/* Page Routes */}
//       <Routes>
//         <Route path="/" element={<Nhome />} />
//         <Route path="/services" element={<Nservices />} />
//         <Route path="/contact" element={<Ncontact />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

//Mini Project -19 Blog App

// //Mini Project : 20 - Movie details
// import { Routes, Route } from "react-router-dom";
// import MovieList from "./components/MovieList";
// import MovieDetails from "./components/MovieDetails";
// import { useEffect, useState } from "react";

// function App() {
//   const [movies, setMovies] = useState([]);

//   useEffect(() => {
//     // Simulating API call
//     setTimeout(() => {
//       setMovies([
//         { id: 1, title: "Jawan", year: 2023, summary: "Thrilling action movie with SRK." },
//         { id: 2, title: "KGF", year: 2022, summary: "Rise of Rocky Bhai." },
//         { id: 3, title: "RRR", year: 2022, summary: "Friendship, action, and revolution!" },
//       ]);
//     }, 500);
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Task 4: Movie Details App</h2>

//       <Routes>
//         <Route path="/" element={<MovieList movies={movies} />} />
//         <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

//Mini Project - 14-01-2026
//Task - 21 - Theme Switcher

// ThemeContext.js
// App.jsx
// import { useContext } from "react";
// import { ThemeContext, ThemeProvider } from "./components/ThemeContext";

// function Content() {
//   const { theme, toggleTheme } = useContext(ThemeContext);

//   return (
//     <>
//       <h2>Theme = {theme}</h2>
//       <button onClick={toggleTheme}>Toggle Theme</button>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <ThemeProvider>
//       <Content />
//     </ThemeProvider>
//   );
// }

//Task - 22 - User Authentication
// import { useContext } from "react";
// import { AuthProvider, AuthContext } from "./components/AuthContext";

// function Content() {
//   const { loggedIn, setLoggedIn } = useContext(AuthContext);
//   return (
//     <>
//       {loggedIn ? (
//         <>
//           <h2>Welcome! You are logged in.</h2>
//           <button onClick={() => setLoggedIn(false)}>Logout</button>
//         </>
//       ) : (
//         <>
//           <h2>Please Login</h2>
//           <button onClick={() => setLoggedIn(true)}>Login</button>
//         </>
//       )}
//     </>
//   );
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <Content />
//     </AuthProvider>
//   );
// }


//Task - 23 - Counter with Context
// import { useContext } from "react";
// import { CounterProvider, CounterContext } from "./components/CounterContext";

// function Display() {
//   const { count } = useContext(CounterContext);
//   return <h2>Count: {count}</h2>;
// }

// function Controls() {
//   const { inc } = useContext(CounterContext);
//   return <button onClick={inc}>Increment</button>;
// }

// export default function App() {
//   return (
//     <CounterProvider>
//       <Display />
//       <Controls />
//     </CounterProvider>
//   );
// }


//Task - 24 - Language Selector (English/French)
import { useContext } from "react";
import { LangProvider, LangContext } from "./components/LangContext";

function Content() {
  const { lang, setLang, texts } = useContext(LangContext);
  return (
    <>
      <h2>{texts[lang]}</h2>
      <button onClick={() => setLang("en")}>English</button>
      <button onClick={() => setLang("fr")}>French</button>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Content />
    </LangProvider>
  );
}