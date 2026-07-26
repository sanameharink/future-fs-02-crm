import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [leads, setLeads] = useState(() => {
    const savedLeads = localStorage.getItem("leads");
    return savedLeads ? JSON.parse(savedLeads) : [];
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.company
    ) {
      alert("Please fill all fields");
      return;
    }


    if (editId) {

      setLeads(
        leads.map((lead) =>
          lead.id === editId
            ? { ...lead, ...formData }
            : lead
        )
      );

      setEditId(null);

    } else {

      const newLead = {
        id: Date.now(),
        ...formData,
      };

      setLeads([...leads, newLead]);
    }


    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "New",
    });
  };


  const deleteLead = (id) => {
    setLeads(
      leads.filter((lead) => lead.id !== id)
    );
  };


  const editLead = (lead) => {

    setFormData({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      company: lead.company,
      status: lead.status,
    });

    setEditId(lead.id);
  };


  const updateStatus = (id, status) => {

    setLeads(
      leads.map((lead) =>
        lead.id === id
          ? { ...lead, status }
          : lead
      )
    );

  };


  const filteredLeads = leads.filter((lead) =>
    lead.name.toLowerCase().includes(search.toLowerCase()) ||
    lead.company.toLowerCase().includes(search.toLowerCase()) ||
    lead.email.toLowerCase().includes(search.toLowerCase())
  );


  return (

    <div className="app">
      <nav className="navbar">
  <h2>Future Interns CRM</h2>

  <div>
    <a href="#dashboard">Dashboard</a>
    <a href="#leads">Leads</a>
    <a href="#about">About</a>
  </div>
</nav>

      <h1>Future Interns CRM</h1>
      <div className="dashboard" id="dashboard">

  <div className="card">
    <h3>Total Leads</h3>
    <p>{leads.length}</p>
  </div>


  <div className="card">
    <h3>New Leads</h3>
    <p>
      {leads.filter(
        (lead) => lead.status === "New"
      ).length}
    </p>
  </div>


  <div className="card">
    <h3>Converted</h3>
    <p>
      {leads.filter(
        (lead) => lead.status === "Converted"
      ).length}
    </p>
  </div>


  <div className="card">
    <h3>Lost</h3>
    <p>
      {leads.filter(
        (lead) => lead.status === "Lost"
      ).length}
    </p>
  </div>

</div>


      <div className="container">


        <div className="form-box">

          <h2>
            {editId ? "Edit Lead" : "Add Lead"}
          </h2>


          <form onSubmit={handleSubmit}>


            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />


            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />


            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
            />


            <input
              type="text"
              name="company"
              placeholder="Company"
              value={formData.company}
              onChange={handleChange}
            />


            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >

              <option>New</option>
              <option>Contacted</option>
              <option>Interested</option>
              <option>Converted</option>
              <option>Lost</option>

            </select>


            <button type="submit">
              {editId ? "Update" : "Add Lead"}
            </button>


          </form>

        </div>



        <div className="list-box" id="leads">

          <h2>
            Leads
          </h2>


          <input
            className="search"
            placeholder="Search..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />


          {
            filteredLeads.length === 0 ? (

              <p>
                No leads added yet
              </p>

            ) : (

              filteredLeads.map((lead)=>(

                <div className="lead-card" key={lead.id}>


                  <h3>
                    {lead.name}
                  </h3>


                  <p>
                    Email: {lead.email}
                  </p>


                  <p>
                    Phone: {lead.phone}
                  </p>


                  <p>
                    Company: {lead.company}
                  </p>
                  <div className={`status ${lead.status.toLowerCase()}`}>
  {lead.status}
</div>


                  <select
                    value={lead.status}
                    onChange={(e)=>
                      updateStatus(
                        lead.id,
                        e.target.value
                      )
                    }
                  >

                    <option>New</option>
                    <option>Contacted</option>
                    <option>Interested</option>
                    <option>Converted</option>
                    <option>Lost</option>

                  </select>


                  <div>

                    <button
                      onClick={()=>editLead(lead)}
                    >
                      Edit
                    </button>


                    <button
                      onClick={()=>deleteLead(lead.id)}
                    >
                      Delete
                    </button>

                  </div>


                </div>

              ))

            )
          }


        </div>


      </div><div className="about" id="about">

  <h2>About This Project</h2>

  <p>
    Future Interns CRM is a lead management system developed
    as part of the Full Stack Web Development Internship.
  </p>

  <p>
    Technologies Used: React, JavaScript, CSS, Vite and Local Storage.
  </p>

</div>


    </div>
    

  );
}


export default App;