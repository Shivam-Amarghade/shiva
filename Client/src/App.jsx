import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Logheader from './components/Logheader'
import HomePage from './pages/homePage/HomePage'
import LoginPage from './pages/authPage/LoginPage'
import ForgotPage from './pages/authPage/forgotPage'
import OtpVerifyPage from './pages/authPage/otpVerifyPage'
import ResetPasswordPage from './pages/authPage/ResetPasswordPage'
import AOS from 'aos'
import 'aos/dist/aos.css'
import ResigrationLevel1, { SearchStep, PersonalStep } from './pages/RegistrationPage/ResigrationLevel1'

function App() {
    useEffect(() => {
        AOS.init({
            duration: 800,
            once: false,
            mirror: true,
            easing: 'ease-in-out',
        })
    }, [])

    return (
        <Router>
            <div className="min-h-screen flex flex-col justify-between overflow-x-hidden">
                <Header />

                <main className="flex-grow pt-10">
                    <Logheader />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/forgot-password" element={<ForgotPage />} />
                        <Route path="/verify-otp" element={<OtpVerifyPage />} />
                        <Route path="/reset-password" element={<ResetPasswordPage />} />
                        
                        <Route path="/student-registration" element={<ResigrationLevel1 />}>
                            <Route index element={<Navigate to="search" replace />} />
                            <Route path="search" element={<SearchStep />} />
                            <Route path="personal" element={<PersonalStep />} />
                        </Route>
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    )
}

export default App
