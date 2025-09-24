import React, { createContext, useContext, useState } from 'react';

const translations = {
  uz: {
    // Common
    language: "O'zbek",
    login: "Kirish",
    logout: "Chiqish",
    save: "Saqlash",
    cancel: "Bekor qilish",
    add: "Qo'shish",
    edit: "Tahrirlash",
    delete: "O'chirish",
    confirm: "Tasdiqlash",
    back: "Orqaga",
    next: "Keyingi",
    loading: "Yuklanmoqda...",
    error: "Xatolik",
    success: "Muvaffaqiyat",
    
    // Navigation
    home: "Bosh sahifa",
    about: "Biz haqimizda",
    contact: "Aloqa",
    features: "Imkoniyatlar",
    dashboard: "Boshqaruv paneli",
    
    // Authentication
    email: "Elektron pochta",
    password: "Parol",
    studentId: "O'quvchi ID",
    name: "Ism",
    role: "Rol",
    student: "O'quvchi",
    teacher: "O'qituvchi",
    admin: "Administrator",
    loginWithStudentId: "O'quvchi ID bilan kirish",
    adminLogin: "Administrator kirish",
    teacherLogin: "O'qituvchi kirish",
    
    // Sign Up
    signUp: "Ro'yxatdan o'tish",
    createAccount: "IlmHub Coin hisobingizni yarating",
    firstName: "Ism",
    lastName: "Familiya",
    username: "Foydalanuvchi nomi",
    confirmPassword: "Parolni tasdiqlang",
    alreadyHaveAccount: "Hisobingiz mavjudmi?",
    dontHaveAccount: "Hisobingiz yo'qmi?",
    signIn: "Kirish",
    backToLogin: "Kirish sahifasiga qaytish",
    backToHome: "Bosh sahifaga qaytish",
    
    // Validation messages
    usernameRequired: "Foydalanuvchi nomi talab qilinadi",
    emailRequired: "Elektron pochta talab qilinadi",
    emailInvalid: "Elektron pochta noto'g'ri",
    passwordRequired: "Parol talab qilinadi",
    passwordMinLength: "Parol kamida 6 ta belgidan iborat bo'lishi kerak",
    passwordsDoNotMatch: "Parollar mos kelmadi",
    firstNameRequired: "Ism talab qilinadi",
    lastNameRequired: "Familiya talab qilinadi",
    enterFirstName: "Ismingizni kiriting",
    enterLastName: "Familiyangizni kiriting",
    enterUsername: "Foydalanuvchi nomini kiriting",
    enterEmail: "Elektron pochta manzilini kiriting",
    enterPassword: "Parolni kiriting",
    confirmPasswordPlaceholder: "Parolni tasdiqlang",
    signingUp: "Ro'yxatdan o'tilmoqda...",
    
    // Dashboard
    welcomeAdmin: "Xush kelibsiz, Administrator",
    welcomeTeacher: "Xush kelibsiz, O'qituvchi",
    welcomeStudent: "Xush kelibsiz, O'quvchi",
    totalTeachers: "Jami o'qituvchilar",
    totalStudents: "Jami o'quvchilar",
    totalItems: "Jami mahsulotlar",
    coinBalance: "Tanga balansi",
    
    // Additional
    ilmhubTitle: "IlmHub Coin",
    ilmhubSubtitle: "Ta'lim uchun raqamli tanga tizimi",
    coins: "tangalar",
    items: "Mahsulotlar",
    students: "O'quvchilar",
    teachers: "O'qituvchilar",
    lightMode: "Yorug' rejim",
    darkMode: "Qora rejim"
  },
  en: {
    // Common
    language: "English",
    login: "Login",
    logout: "Logout",
    save: "Save",
    cancel: "Cancel",
    add: "Add",
    edit: "Edit",
    delete: "Delete",
    confirm: "Confirm",
    back: "Back",
    next: "Next",
    loading: "Loading...",
    error: "Error",
    success: "Success",
    
    // Navigation
    home: "Home",
    about: "About",
    contact: "Contact Us",
    features: "Features",
    dashboard: "Dashboard",
    
    // Authentication
    email: "Email",
    password: "Password",
    studentId: "Student ID",
    name: "Name",
    role: "Role",
    student: "Student",
    teacher: "Teacher",
    admin: "Admin",
    loginWithStudentId: "Login with Student ID",
    adminLogin: "Admin Login",
    teacherLogin: "Teacher Login",
    
    // Sign Up
    signUp: "Sign Up",
    createAccount: "Create your IlmHub Coin account",  
    firstName: "First Name",
    lastName: "Last Name",
    username: "Username",
    confirmPassword: "Confirm Password",
    alreadyHaveAccount: "Already have an account?",
    dontHaveAccount: "Don't have an account?",
    signIn: "Sign In",
    backToLogin: "Back to Login",
    backToHome: "Back to Home",
    
    // Validation messages
    usernameRequired: "Username is required",
    emailRequired: "Email is required",
    emailInvalid: "Email is invalid",
    passwordRequired: "Password is required",
    passwordMinLength: "Password must be at least 6 characters",
    passwordsDoNotMatch: "Passwords do not match",
    firstNameRequired: "First name is required", 
    lastNameRequired: "Last name is required",
    enterFirstName: "Enter first name",
    enterLastName: "Enter last name",
    enterUsername: "Enter username",
    enterEmail: "Enter email address",
    enterPassword: "Enter password",
    confirmPasswordPlaceholder: "Confirm your password",
    signingUp: "Signing Up...",
    
    // Dashboard
    welcomeAdmin: "Welcome, Admin",
    welcomeTeacher: "Welcome, Teacher",
    welcomeStudent: "Welcome, Student",
    totalTeachers: "Total Teachers",
    totalStudents: "Total Students",
    totalItems: "Total Items",
    coinBalance: "Coin Balance",
    
    // Additional
    ilmhubTitle: "IlmHub Coin",
    ilmhubSubtitle: "Digital Coin System for Education",
    coins: "coins",
    items: "Items",
    students: "Students",
    teachers: "Teachers",
    lightMode: "Light Mode",
    darkMode: "Dark Mode"
  }
};

const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('uz');

  const t = (key) => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}