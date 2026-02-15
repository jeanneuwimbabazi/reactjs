import React from "react";
import "./Team.css";

// Sample team member data with images
const teamMembers = [
  {
    id: 1,
    name: "Dr. UWIMBABAZI Jeanne",
    role: "Director",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    description: "Leading our institution with vision and dedication to quality education.",
    email: "jeanne@gardentvet.rw"
  },
  {
    id: 2,
    name: "Muhutu Patrick",
    role: "Deputy Director",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    description: "Overseeing academic programs and student welfare.",
    email: "patrick@gardentvet.rw"
  },
  {
    id: 3,
    name: "Mukeshimana Alice",
    role: "Head of Agriculture",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    description: "Expert in modern agricultural techniques and sustainable farming.",
    email: "alice@gardentvet.rw"
  },
  {
    id: 4,
    name: "Niyonkuru Jean",
    role: "Head of Hospitality",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    description: "Training the next generation of hospitality professionals.",
    email: "jean@gardentvet.rw"
  },
  {
    id: 5,
    name: "Uwingabire Faith",
    role: "Head of Tourism",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
    description: "Bringing global tourism expertise to our students.",
    email: "faith@gardentvet.rw"
  },
  {
    id: 6,
    name: "Hakizimana Eric",
    role: "Head of ICT",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    description: "Preparing students for the digital future.",
    email: "eric@gardentvet.rw"
  },
  {
    id: 7,
    name: "Mukamana Diane",
    role: "Student Affairs",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    description: "Supporting student growth and development.",
    email: "diane@gardentvet.rw"
  },
  {
    id: 8,
    name: "Ndatimana Samuel",
    role: "Lab Technician",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    description: "Maintaining laboratory facilities for practical learning.",
    email: "samuel@gardentvet.rw"
  }
];

function Team() {
  return (
    <main className="team-page">
      <section className="team-hero">
        <div className="team-hero-overlay" />
        <h1>Our Team</h1>
        <p>
          Meet the dedicated team behind Gardent TVET School. Our experienced faculty and staff 
          work together to provide quality education and support to all students.
        </p>
      </section>

      <section className="team-members-section">
        <div className="container">
          <h2>Team Members</h2>
          
          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-card-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-card-content">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p className="team-description">{member.description}</p>
                  <a href={`mailto:${member.email}`} className="team-email">
                    {member.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team-cta">
        <div className="container">
          <h2>Join Our Team</h2>
          <p>
            Are you passionate about education and want to make a difference? 
            We're always looking for talented individuals to join our team.
          </p>
          <a href="/contact" className="cta-button">Contact Us</a>
        </div>
      </section>
    </main>
  );
}

export default Team;
