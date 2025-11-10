// import logo from './logo.svg';
// import Classcomponents from './components/classcomponents';
// import Button from './components/Button1';
// import Resume from './components/Resume';
// import Admin from './components/Admin';
//    import TextField from './components/Textfield' ;
//   import Header from './components/Header';
// import '../App.css';
// function App() {
//   return (
//     <div>
// //       {/* <Classcomponents/> */}
// {/* //       {<Resume/> } */}
// <Header/>
// //       {/* <Button/> */}
// //       {/* <Admin/> */}
//   {/* <TextField/>  */}
// //     </div>
//   );
// }


// import React from "react";
// // // import Admin from "./components/Admin";
// // // import Home from   "./components/Home"; 
// // import UserRegister from "./components/UserRegister";
// // // import AdminReg from "./components/AdminReg";
// import ViewPlant from "./components/ViewPlant";
// import Resume from "./components/Resume";
// import Wcallback from "./components/Wcallback";

// function App() {
//   return (
// // // //     //  <Admin/>
// // // //     <Home/>
// // //      <UserRegister/>
// // //     // <AdminReg/>
// //   //  <ViewPlant/>
// <Resume/>

//   )

// }

// export default App;





// import React, { useState } from 'react';
// import Appbar from './components/Appbar';
// import Grid from './components/Grid';
// import Card from './components/Card';
// // import Textfield from'./components/Text-field';
// import Checkbox from './components/Checkbox';
// import MyButton from './components/MyButton';
// import Dialog from './components/Dialog';
// import Webserver from './components/Webserver';

// function App() {
//   const [name, setName] = useState('');
//   const [accepted, setAccepted] = useState(false);
//   const [openDialog, setOpenDialog] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Appbar title="My App" />

//       <Grid>
//         <Card title="User Form">
//           {/* <Textfield
//             placeholder="Your name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           /> */}
//           <Checkbox
//             label="Accept terms"
//             checked={accepted}
//             onChange={(e) => setAccepted(e.target.checked)}
//           />
//           <MyButton onClick={() => setOpenDialog(true)}>Open Dialog</MyButton>
//         </Card>
//       </Grid>

//       <Dialog
//         open={openDialog}
//         onClose={() => setOpenDialog(false)}
//         title="Dialog Title"
//       >
//         <p>Hello {name || 'Guest'}, you {accepted ? 'accepted' : 'did not accept'} the terms.</p>
//       </Dialog>
//     </div>
//   );
// }

// export default App;


// import React from "react";
// import { ThemeProvider, useTheme } from "./Context";
// import "../Style/theme.css"; // custom CSS
// // import ThemeContext from './components/ThemeContext';

// function ThemeControls() {
//   const { theme, toggleTheme, color, changeColor } = useTheme();

//   return (
//     <div className="controls">
//       <h1>🎨 Theme Customizer</h1>
//       <button onClick={toggleTheme} className="toggle-btn">
//         Toggle {theme === "light" ? "Dark" : "Light"} Mode
//       </button>

//       <div className="color-picker">
//         <label>Pick Accent Color:</label>
//         <input
//           type="color"
//           value={color}
//           onChange={(e) => changeColor(e.target.value)}
//         />
//       </div>

//       <div className="preview-box">
//         <p>
//           Preview with accent color: <span style={{ color }}>{color}</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <ThemeProvider>
//       <ThemeControls />
//     </ThemeProvider>
  
//   );
// }






import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import UserLogin from "./components/UserLogin";
import Admin from "./components/Admin";
import UserRegister from "./components/UserRegister";
import ViewPlant from "./components/ViewPlant";
import AdminDashboard from "./components/AdminDashboard";
import Assignment6 from "./components/Assignment6";
import Assignment7 from "./components/Assignment7";
import Assignment8 from "./components/Assignment8";
import Assignment9 from "./components/Assignment9";
import Assignment10 from "./components/Assignment10";
import Assignment11 from "./components/Assignment11";
import Assignment12 from "./components/Assignment12";
import Assignment13 from "./components/Assignment13";
import Assignment14 from "./components/Assignment14";
import Assignment15 from "./components/Assignment15";
import Assignment16 from "./components/Assignment16";
import Assignment12 from "./components/Assignment12"; 


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/admin-login" element={<Admin/>} />
        <Route path="/User-Register" element={<UserRegister/>}/>
        {/* <Route path="/View-Plant" element={<ViewPlant/>}/> */}
        {/* <Route path="/Admin-Register" element={<AdminReg/>}/> */}
        <Route path="/View-Plant" element={<ViewPlant/>}/>
        <Route path="/Admin-Dashboard" element={<AdminDashboard/>}/>
        <Route path="/assignment6" element={<Assignment6/>}/>
        <Route path="/assignment7" element={<Assignment7/>}/>
        <Route path="/assignment8" element={<Assignment8/>}/>
        <Route path="/assignment9" element={<Assignment9/>}/>
        <Route path="/assignment10" element={<Assignment10/>}/>
        <Route path="/assignment11" element={<Assignment11/>}/>
        <Route path="/assignment12" element={<Assignment12/>}/>
        <Route path="/assignment13" element={<Assignment13/>}/>
        <Route path="/assignment14" element={<Assignment14/>}/>
        <Route path="/assignment15" element={<Assignment15/>}/>
        <Route path="/assignment16" element={<Assignment16/>}/>
        <Route path="/assignment12" element={<Assignment12/>}/>
      </Routes>
    </Router>
  );
}

export default App;