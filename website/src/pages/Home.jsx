import Myprofile from "../assets/Myprofile.jpeg";

function Home() {
  return (
    <div className ="page">
      <div className ="card">
        <h1>Priyanka Gogoi</h1>
        <h3>B.Tech Computer Science Student</h3>
        <img src={Myprofile} alt='Myprofile' className="profile-img"/>
        <div className="about">
      <p>
        Hello! I am <b>Priyanka Gogoi</b>, a B.Tech Computer Science student 
        with a strong passion for web development. I enjoy building user-friendly websites using technologies like 
        React, HTML, CSS, and JavaScript.
      </p>

      <p>
        I am continuously improving my coding and problem-solving skills 
        through hands-on projects and learning new tools. My goal is to become a skilled 
        software developer and contribute to innovative projects in the future.
      </p>
    </div>
      </div>
    </div>
  )
}
export default Home;