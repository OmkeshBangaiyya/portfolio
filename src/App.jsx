import './App.css'
import Skill from './component/skill'
import Profile from './assets/profile.jpeg'
import Education from './component/education'
import Resume from './component/Resume'


function App() {
  const name = "Omkesh Bangaiyya";
  const profession = "Full Stack Developer";
  const projects = [
    {
      title: "Gtalk-CHAT APPLICATION",
      description: "Built a scalable real-time chat system using React.js and Spring Boot with WebSocket communication. Designed and developed RESTful APIs for authentication, messaging, and user management. Implemented JWT-based authentication and Spring Security for secure access control. Integrated Redis caching, reducing response time and improving system performance. Used MinIO for efficient file storage and retrieval. Handled concurrent users using asynchronous processing and optimized backend performance. Followed clean architecture principles for scalability and maintainability.",
      link: "https://github.com/OmkeshBangaiyya/GTalk"
    },
    {
      title: "Lundry Web Application",
      description: "Built a scalable real-time chat system using React.js and Spring Boot with WebSocket communication. Designed and developed RESTful APIs for authentication, messaging, and user management. Implemented JWT-based authentication and Spring Security for secure access control. Integrated Redis caching, reducing response time and improving system performance. Used MinIO for efficient file storage and retrieval. Handled concurrent users using asynchronous processing and optimized backend performance. Followed clean architecture principles for scalability and maintainability. Developed a full-stack web application using React.js, Node.js, and MongoDB. Designed REST APIs (GET, POST, PUT, PATCH) for order and user management. Implemented role-based access control and secure authentication mechanisms. Improved application performance by optimizing database queries and schema design. Built responsive UI, enhancing user experience across devices.",
      link: "https://github.com/OmkeshBangaiyya/Laundry-Web-App"
    }]
  const mobile = "+91-9834287281";
  const email = "omkeshbangaiyya@gmail.com";
  const linkdin = "https://www.linkedin.com/in/omkesh-bangaiyya/";
  const github = "https://github.com/OmkeshBangaiyya";
  return (
    <div className='App'>
      {/* Header Section */}
      <header className='header'>
        <nav>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skill">Skill</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contacts</a>
        </nav>
        <img src={Profile} alt="" />
        <h1>{name}</h1>
        <p>{profession}</p>
      </header>

      {/* About Section */}
      <section id='about' className='about-section'>
        <h2>About Me</h2>
        <p>I am <b>{name}</b> a passionate <b>{profession}</b> with experience in building scalable and responsive web applications. I enjoy working with technologies like React.js, Node.js, and Spring Boot to create efficient and user-friendly solutions. I have a strong interest in backend development, API design, and system optimization. I always focus on writing clean, maintainable code and continuously improving my skills by learning new technologies and working on real-world projects.</p>
      </section>

      {/* Education section */}
      <section id='education' className='education-section'>
        <Education/>
      </section>

      {/* Skill section */}
      <section id='skill' className='skill-section'>
        <Skill />
      </section>

      {/* Project Section */}
      <section id='projects' className='project-section'>
        <h2>Projects</h2>
        <div className='project-list'>
          {projects.map((project, index) => (
            <div key={index} className='project-item'>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link}>{project.title}</a>
            </div>
          ))}
        </div>
      </section>

     {/* Resume */}
      <section id='resume'>
        <Resume />
      </section>

      {/* Contact Section */}
      <section id='contact' className='contact-section'>
        <h2>Contact Us</h2>
        <div className='contact-list'>
          <h2>{mobile}</h2>
          <h2><a href={linkdin}>Linkdin</a></h2>
          <h2><a href={github}>GitHub</a></h2>
          <h2><a href="">{email}</a></h2>
        </div>
      </section>

      <footer>
        <p>©2026 Omkesh Bangaiyya | Full Stack Developer</p>
      </footer>

    </div>
  )
}

export default App
