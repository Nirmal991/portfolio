import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class 10th (CBSE)</h4>
                <h5>Army Public School, Jabalpur</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Successfully completed Class 10th with 89.3%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class 12th (CBSE)</h4>
                <h5>Army Public School, Jabalpur</h5>
              </div>
              <h3>2021-2022</h3>
            </div>
            <p>
              Completed Senior Secondary education with 91.4%. Developed a strong foundation in core subjects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in CSE</h4>
                <h5>Medicaps University, Indore, MP</h5>
              </div>
              <h3>Aug 2022 - June 2026</h3>
            </div>
            <p>
              Pursuing Bachelor of Technology with a CGPA of 7.9/10. Exploring emerging technologies, system design, and scalability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
