/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import ARIAInterview from './pages/ARIAInterview';
import AboutUs from './pages/AboutUs';
import AdminDashboard from './pages/AdminDashboard';
import Analytics from './pages/Analytics';
import AptitudeCurriculum from './pages/AptitudeCurriculum';
import CNcurriculum from './pages/CNcurriculum';
import CRIDashboard from './pages/CRIDashboard';
import CRISnapshot from './pages/CRISnapshot';
import CareerDiagnostic from './pages/CareerDiagnostic';
import Ccurriculum from './pages/Ccurriculum';
import Contact from './pages/Contact';
import DBMScurriculum from './pages/DBMScurriculum';
import DSACurriculum from './pages/DSACurriculum';
import Dashboard from './pages/Dashboard';
import DiagnosticEngine from './pages/DiagnosticEngine';
import InterviewSimulator from './pages/InterviewSimulator';
import Landing from './pages/Landing';
import LearningPaths from './pages/LearningPaths';
import MentorHub from './pages/MentorHub';
import OOPcurriculum from './pages/OOPcurriculum';
import OScurriculum from './pages/OScurriculum';
import RecruiterTalentPool from './pages/RecruiterTalentPool';
import SQLcurriculum from './pages/SQLcurriculum';
import SkillLab from './pages/SkillLab';
import TechnicalHub from './pages/TechnicalHub';
import __Layout from './Layout.jsx';


export const PAGES = {
    "ARIAInterview": ARIAInterview,
    "AboutUs": AboutUs,
    "AdminDashboard": AdminDashboard,
    "Analytics": Analytics,
    "AptitudeCurriculum": AptitudeCurriculum,
    "CNcurriculum": CNcurriculum,
    "CRIDashboard": CRIDashboard,
    "CRISnapshot": CRISnapshot,
    "CareerDiagnostic": CareerDiagnostic,
    "Ccurriculum": Ccurriculum,
    "Contact": Contact,
    "DBMScurriculum": DBMScurriculum,
    "DSACurriculum": DSACurriculum,
    "Dashboard": Dashboard,
    "DiagnosticEngine": DiagnosticEngine,
    "InterviewSimulator": InterviewSimulator,
    "Landing": Landing,
    "LearningPaths": LearningPaths,
    "MentorHub": MentorHub,
    "OOPcurriculum": OOPcurriculum,
    "OScurriculum": OScurriculum,
    "RecruiterTalentPool": RecruiterTalentPool,
    "SQLcurriculum": SQLcurriculum,
    "SkillLab": SkillLab,
    "TechnicalHub": TechnicalHub,
}

export const pagesConfig = {
    mainPage: "Landing",
    Pages: PAGES,
    Layout: __Layout,
};