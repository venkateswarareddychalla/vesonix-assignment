import React from "react";
import "./App.css";

import { useState, useEffect } from "react";

let dummyData = [
  {
    id: 1,
    name: "venky",
    email: "venky@gmail.com",
    position: "React Developer",
    experience: 1.5,
    status: "Applied",
  },
  {
    id: 2,
    name: "ravi",
    email: "ravi@gmail.com",
    position: "React Developer",
    experience: 1.5,
    status: "Applied",
  },
  {
    id: 3,
    name: "vasu",
    email: "vasu@gmail.com",
    position: "React Developer",
    experience: 1.5,
    status: "Applied",
  },
];

const App = () => {
  const [candidateData, setCandidateData] = useState(dummyData);
  const [appliedCount, setAppliedCount] = useState(0);
  const [InterviewdCount, setInterviewdCount] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);
  const [addData, setAddData] = useState({
    name: "",
    email: "",
    position: "",
    experience: 0,
    status: "",
  });
  const [filters, setFilters] = useState({
    search: "",
    status: "All Statuses",
  });

  const onChangeFormData = (event) => {
    setAddData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const onChangeFilters = (event) => {
    setFilters((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    // const {name, email, position, experience, status} = addData;
    setCandidateData((prev) => [...prev, addData]);
  };

  const handleEdit = (id) => {
    console.log("Edit candidate with ID:", id);
    // Implement edit functionality here
    const cand = candidateData.find((cand) => cand.id === id);
    setAddData(prev => (prev.map(c => c.id === id ? cand : c)));
    
  }

  return (
    <div>
      {/* Filters Section */}
      <div>
        <div>
          <label htmlFor="search" className="">
            Search
          </label>
          <input
            placeholder="Type to search..."
            id="search"
            type="search"
            value={filters.search}
            onChange={onChangeFilters}
            name="search"
            className=""
          />
        </div>
        <div className="">
          <label htmlFor="status" className="">
            Status Filter
          </label>
          <select
            value={filters.status}
            onChange={onChangeFilters}
            name="status"
            id="status"
            className=""
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Screening">Screening</option>
            <option value="Interviewed">Interviewed</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Summary Section */}
      <div className="">
        <h1 className="">Summary</h1>
        <div className="">
          <p className="">Total Candidates</p>
          <h1 className="">{candidateData.length}</h1>
        </div>
        <div className="">
          <p className="">Applied</p>
          <h1 className="">1</h1>
        </div>
        <div className="">
          <p className="">Interviewd</p>
          <h1 className="">1</h1>
        </div>
        <div className="">
          <p className="">Selected</p>
          <h1 className="">1</h1>
        </div>
        <p className="">
          In React, these values should be calculated dynamically based on the
          current candidate list.
        </p>
      </div>

      {/* add/edit candidate */}
      <div className="">
        <h1 className="">Add/Edit Candidate</h1>
        <form onSubmit={handleSubmit} className="">
          <div className="">
            <label htmlFor="name" className="">
              Name *
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter full name"
              className=""
              value={addData.name}
              name="name"
              onChange={onChangeFormData}
            />
          </div>
          <div className="">
            <label htmlFor="email" className="">
              Email *
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              className=""
              value={addData.email}
              name="email"
              onChange={onChangeFormData}
            />
          </div>
          <div className="">
            <label htmlFor="position" className="">
              Position *
            </label>
            <input
              id="position"
              type="text"
              placeholder="e.g., React Developer"
              className=""
              value={addData.position}
              name="position"
              onChange={onChangeFormData}
            />
          </div>
          <div className="">
            <label
              htmlFor="experience"
              className=""
            >{`Experience (years) *`}</label>
            <input
              id="experience"
              type="number"
              placeholder="e.g., 2"
              className=""
              value={addData.experience}
              name="experience"
              onChange={onChangeFormData}
            />
          </div>
          <div className="">
            <label htmlFor="status" className="">
              Status *
            </label>
            <select
              id="status"
              type="text"
              className=""
              value={addData.status}
              name="status"
              onChange={onChangeFormData}
            >
              <option value="Select Status" className="">
                Select Status
              </option>
              <option value="Applied" className="">
                Applied
              </option>
              <option value="Screening" className="">
                Screening
              </option>
              <option value="Interviewed" className="">
                Interviewed
              </option>
              <option value="Selected" className="">
                Selected
              </option>
              <option value="Rejected" className="">
                Rejected
              </option>
            </select>
          </div>
        </form>
        <div className="">
          <button className="" type="submit">
            Save
          </button>
          <button className="">Clear</button>
        </div>
        <p className="">
          in Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione
          neque dolorum, ab doloremque, aut iusto iste eum repudiandae enim ad
          distinctio quia, necessitatibus deserunt tempore quidem. Quidem,
          ipsum. Consequuntur, iste?
        </p>
      </div>

      {/* candidate list */}
      <div className="">
        <h1 className="">Candidates List</h1>
        <p className="">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quae vero
          quisquam ipsam sed doloremque exercitationem et nulla amet, magnam
          nisi sint fugit reprehenderit, rerum voluptatibus hic. At officiis
          quas est.
        </p>
        <table className="">
          <thead>
            <tr className="">
              <th className="">Name</th>
              <th className="">Email</th>
              <th className="">Position</th>
              <th className="">Experience (Years)</th>
              <th className="">status</th>
              <th className="">Actions</th>
            </tr>
          </thead>
          <tbody className="">
            {candidateData.map((index, each) => (
              <tr key={each.id} className="">
                <td  className="">{each.name}</td>
                <td  className="">{each.email}</td>
                <td  className="">{each.position}</td>
                <td  className="">{each.experience}</td>
                <td  className="">{each.status}</td>
                <td  className="">
                  <button onClick={() => handleEdit(each.id)}>Edit</button>
                  <button>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
