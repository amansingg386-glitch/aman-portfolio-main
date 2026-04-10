import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Achievements
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Science</h4>
                <h5>Marwadi University</h5>
              </div>
              <h3>2024 - Present</h3>
            </div>
            <p>
              Currently pursuing B.Tech Computer Engineering. CGPA: 8.6.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>High School</h4>
                <h5>Lucknow Public School, Lucknow</h5>
              </div>
              <h3>2021 - 2023</h3>
            </div>
            <p>
              Completed High School Education.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Java Course Completion & Web App Development</h4>
                <h5>Key Achievements</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed 5 online courses on advanced Java, improving programming skills by 20%. Led a team of 4 in creating a web app used by 100 users.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
