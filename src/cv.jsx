export default function CV({ className, onEdit, formData }) {
  return (
    <>
      <div className={className}>
        <h1 className="title">Cv Application</h1>

        <div className="container">
          <div className="personal">
            <h2>Personal Information</h2>

            <p className="cv-field">
              <span className="cv-label">Name:</span>
              <span className="cv-value">{formData.name}</span>
            </p>

            <p className="cv-field">
              <span className="cv-label">Email:</span>
              <span className="cv-value">{formData.email}</span>
            </p>

            <p className="cv-field">
              <span className="cv-label">Phone:</span>
              <span className="cv-value">{formData.phone}</span>
            </p>
          </div>

          <div className="education">
            <h2>Educational Experience</h2>

            <p className="cv-field">
              <span className="cv-label">School name:</span>
              <span className="cv-value">{formData.school}</span>
            </p>

            <p className="cv-field">
              <span className="cv-label">Title of study:</span>
              <span className="cv-value">{formData.study}</span>
            </p>

            <p className="cv-field">
              <span className="cv-label">Date of study:</span>
              <span className="cv-value">{formData.studyDate}</span>
            </p>
          </div>

          <div className="experience">
            <h2>Practical Experience</h2>

            <p className="cv-field">
              <span className="cv-label">Company name:</span>
              <span className="cv-value">{formData.company}</span>
            </p>

            <p className="cv-field">
              <span className="cv-label">Position title:</span>
              <span className="cv-value">{formData.position}</span>
            </p>

            <p className="cv-field">
              <span className="cv-label">Main responsibilities:</span>
              <span className="cv-value">{formData.responsibilities}</span>
            </p>

            <p className="cv-field">
              <span className="cv-label">Date from:</span>
              <span className="cv-value">{formData.from}</span>
            </p>

            <p className="cv-field">
              <span className="cv-label">Date until:</span>
              <span className="cv-value">{formData.until}</span>
            </p>
          </div>

          <div className="buttons">
            <button className="edit-button" onClick={onEdit}>
              Edit
            </button>

            <button className="submit-button">Submit</button>
          </div>
        </div>
      </div>
    </>
  );
}
