import './App.css';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header.js';
import TeacherHeader from './components/Teacher-Page/TeacherHeader/TeacherHeader.js';
import Footer from './components/Footer/Footer.js';

import StudentMain from './components/Student-Page/Main/Main.js';

import LessonsMain from './components/Lessons/Main/LessonsMain.js';

import SingleLessonMain from './components/SingleLessonPage/SingleLessonMain.js';

import DocumentsMain from './components/Documents/Main/Main.js';

import AllTasksMain from './components/AllTasks/Main/AllTasksMain.js';

import AuthMain from './components/Auth/Main/Main.js';  

import TeacherMain from './components/Teacher-Page/Main/Main.js';
import ManageLessonsMain from './components/Teacher-Page/Manage/ManageLessons/ManageLessonsMain.js'
import ManageTasksMain from './components/Teacher-Page/Manage/ManageTasks/ManageTasksMain.js'
import ManageDocumentsMain from './components/Teacher-Page/Manage/ManageDocuments/ManageDocumentsMain.js'
import ManageStudentsMain from './components/Teacher-Page/Manage/ManageStudents/ManageStudentsMain.js'
import AllActivitiesMain from './components/Teacher-Page/AllActivities/AllActivitiesMain.js';
import ManageModel from './components/Model/ManageModel.js'

import CreateLessonMain from './components/Teacher-Page/Create/CreateLesson/CreateLessonMain.js'
import CreateTaskMain from './components/Teacher-Page/Create/CreateTask/CreateTaskMain.js'


function AuthPage() {
  return <AuthMain />;
}

function StudentPage() {
  return (
    <>
      <Header />
      <StudentMain />
      <Footer />
    </>
  );
}
function LessonsPage() {
  return (
    <>
      <Header />
      <LessonsMain />
      <Footer />
    </>
  );
}

function SingleLessonPage() {
  return (
    <>
      <Header />
      <SingleLessonMain />
      <Footer />
    </>
  )
}
function DocumentsPage() {
  return (
    <>
      <Header />
      <DocumentsMain />
      <Footer />
    </>
  );
}

function AllTasksPage() {
  return (
    <>
      <Header />
      <AllTasksMain />
      <Footer />
    </>
  )
}

function TeacherPage() {
  return (
    <>
      <TeacherHeader />
      <TeacherMain />
      <Footer />
    </>
  )
}

function ManageLessonsPage() {
  return (
    <>
      <TeacherHeader />
      <ManageLessonsMain />
      <Footer />
    </>
  )
}

function ManageDocumentsPage() {
  return (
    <>
      <TeacherHeader />
      <ManageDocumentsMain />
      <Footer />
    </>
  )
}

function ManageTasksPage() {
  return (
    <>
      <TeacherHeader />
      <ManageTasksMain />
      <Footer />
    </>
  )
}

function ManageStudentsPage() {
  return (
    <>
      <TeacherHeader />
      <ManageStudentsMain />
      <Footer />
    </>
  )
}

function AllActivitiesPage() {
  return (
    <>
      <TeacherHeader />
      <AllActivitiesMain />
      <Footer />
    </>
  )
}

function CreateLessonPage() {
  return (
    <>
      <TeacherHeader />
      <CreateLessonMain />
      <Footer />
    </>
  )
}

function CreateTaskPage() {
  return (
    <>
      <TeacherHeader />
      <CreateTaskMain />
      <Footer />
    </>
  )
}

function Model() {
  return (
    <>
      <Header />
      <ManageModel />
      <Footer />
    </>
  )
}
export default function App() {
  return (
   <Routes>
    <Route path="/" element={AuthPage()}/>
    <Route path="/student" element={StudentPage()}/>
    <Route path="/lessons" element={LessonsPage()}/>
    <Route path="/documents" element={DocumentsPage()}/>
    <Route path="/allTasks" element={AllTasksPage()}/>
    <Route path="/lessons/:id" element={SingleLessonPage()} />

    <Route path="/teacher" element={TeacherPage()}/>
    <Route path="/manageLessons" element={ManageLessonsPage()}/>
    <Route path="/manageDocuments" element={ManageDocumentsPage()}/>
    <Route path="/manageTasks" element={ManageTasksPage()}/>
    <Route path="/manageStudents" element={ManageStudentsPage()}/>
    <Route path="/allActivities" element={AllActivitiesPage()}/>
    <Route path="/manageModel" element={Model()} />
    
    <Route path="/createLesson" element={CreateLessonPage()}/>
    <Route path="/createTask" element={CreateTaskPage()}/>
    {/* <Route path="*" element={}/> */}
   </Routes>
  );
}