//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'

//function App() {
  //const [count, setCount] = useState(0)

  //return (
    //<>
      //<div>
        //<a href="https://vite.dev" target="_blank">
          //<img src={viteLogo} className="logo" alt="Vite logo" />
        //</a>
        //<a href="https://react.dev" target="_blank">
          //<img src={reactLogo} className="logo react" alt="React logo" />
        //</a>
      //</div>
      //<h1>Vite + React</h1>
      //<div className="card">
        //<button onClick={() => setCount((count) => count + 1)}>
          //count is {count}
        //</button>
        //<p>
         // Edit <code>src/App.tsx</code> and save to test HMR
        //</p>
      //</div>
      //<p className="read-the-docs">
        //Click on the Vite and React logos to learn more
     // </p>
    //</>
  //)
//}

//export default App

//import { Toaster } from 'react-hot-toast'
//import { Toaster } from "@/components/ui/toaster";
//import { Toaster } from "@/components/ui/sonner";
//import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from 'react-hot-toast'
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Navbar } from "@/components/layout/Navbar";
// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { Wallet } from "./pages/Wallet";
import { Subscription } from "./pages/Subscription";
import { Courses } from "./pages/Courses";
import { CourseDetails } from "./pages/CourseDetails";
import { AdminPanel } from "./pages/AdminPanel";
import TeacherDashboard from "./pages/teacherDashboard"
import {TeacherRegister } from "./pages/TeacherRegister"
import AddLessonsPage from "./pages/AddLessonsPage"
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
       
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/teacherregister" element={<TeacherRegister />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/teacher/courses/:courseId/add-lesson" element={<AddLessonsPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/wallet"
              element={
                <ProtectedRoute>
                  <Wallet />
                </ProtectedRoute>
              }
            />
            <Route
              path="/subscription"
              element={
                <ProtectedRoute>
                  <Subscription />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminPanel />
                </ProtectedRoute>
              }
            />
            <Route 
              path="/teacherDashboard" 
              element={
                <ProtectedRoute requireTeacher>
                  <TeacherDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;