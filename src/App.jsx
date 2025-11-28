import "./App.css";
import { useState } from "react";

function App() {
  // 100 Student names
  const students = [
    "Aarav","Aarya","Abhinav","Aditya","Aishwarya","Ajay","Akash","Akhila","Alok","Amrutha",
    "Ananya","Anil","Anita","Ankith","Anu","Arjun","Arvind","Ashok","Aswini","Avinash",
    "Balaji","Balu","Bharath","Bhargav","Bhavana","Bhuvan","Bindu","Bobby","Bhuvana","Bharani",
    "Chaitanya","Chandu","Chandrika","Charan","Charitha","Deepak","Deepika","Devi","Divya","Dileep",
    "Eesha","Eshwar","Emmanuel","Eramma","Elisha","Farhan","Fathima","Firoz","Fathima Begum","Faizal",
    "Ganesh","Geetha","Gopi","Govind","Gowri","Harsha","Harini","Hema","Hemanth","Hitesh",
    "Indu","Ishaan","Isha","Indira","Imran","Jagadeesh","Jahnavi","Jai","Jaswanth","Jaya",
    "Jyothi","Jeevan","Jahnvi","Jayanth","Jasdeep","Kamal","Karthik","Kavya","Keerthi","Kiran",
    "Krishna","Kusuma","Kalyani","Kranthi","Karthika","Lakshmi","Lalitha","Lohith","Lokesh","Lavanya",
    "Mahesh","Manasa","Manoj","Meghana","Mounika","Krishna","Kusuma","Kalyani","Kranthi","Karthika"
  ];

  const [page, setPage] = useState(1);
  const studentsPerPage = 10;

  // Calculate slice indices
  const startIndex = (page - 1) * studentsPerPage;
  const currentStudents = students.slice(startIndex, startIndex + studentsPerPage);

  const totalPages = Math.ceil(students.length / studentsPerPage);

  // Pagination handlers
  const prevPage = () => page > 1 && setPage(page - 1);
  const nextPage = () => page < totalPages && setPage(page + 1);

  return (
    <div>
      {/* HEADER */}
      <div className="header">
        <button className="nav-btn" onClick={prevPage}>←</button>
        <h2 className="title">Student List - Page {page}</h2>
        <button className="nav-btn" onClick={nextPage}>→</button>
      </div>

      {/* CENTERED TABLE */}
      <div className="table-container">
        <table className="student-table">
          <thead>
            <tr>
              <th>Sl. No</th>
              <th>Student Name</th>
            </tr>
          </thead>

          <tbody>
            {currentStudents.map((name, index) => (
              <tr key={index}>
                <td>{startIndex + index + 1}</td>
                <td>{name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
