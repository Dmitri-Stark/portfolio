// import { BrowserRouter } from "react-router-dom";
// import {
//   About,
//   Contact,
//   Experience,
//   Feedbacks,
//   Hero,
//   Navbar,
//   Tech,
//   Works,
//   StarsCanvas,
// } from "./components";

// const App = () => {
//   return (
//     <BrowserRouter>
//       <div className="relative z-0 bg-primary">
//         <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
//           <Navbar />
//           <Hero />
//         </div>
//         <About />
//         <Experience />
//         <Tech />
//         <Works />
//         <Feedbacks />
//         <div className="relative z-0">
//           <Contact />
//           <StarsCanvas />
//         </div>
//       </div>
//     </BrowserRouter>
//   );
// };

// export default App;

// App.jsx
import { BrowserRouter } from "react-router-dom";
import {
  AboutWithWrapper, // Ensure you're importing the wrapped About component
  Contact,
  Experience,
  // WrappedExperience,
  Feedbacks,
  Hero,
  Navbar,
  // Tech,
  Works,
  StarsCanvas,
} from "./components"; // imports from the components directory

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Hero />
        </div>
        <AboutWithWrapper /> {/* Render the wrapped About component */}
        {/* <WrappedExperience/> */}
        <div className="py-10">
          <Experience />
        </div>
        {/* <Tech /> */}
        <div className="my-10">
          <Works />
        </div>
        <div className="py-10">
          <Feedbacks />
        </div>
        <div className="relative z-0 py-10">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
