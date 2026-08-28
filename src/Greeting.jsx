export default function Form({ className, onSubmit, formData, onChange }) {
  function handleFormSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <>
      <div className={className}>
        <h1 className="title">Cv Application</h1>

        <div className="container">
          <form onSubmit={handleFormSubmit}>
            <div className="personal">
              <h2>Personal Information</h2>

              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={onChange}
                placeholder="Enter your name"
                required
              />

              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={onChange}
                placeholder="Enter your email"
                required
              />

              <label htmlFor="phone">Phone:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={onChange}
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="education">
              <h2>Educational Experience</h2>

              <label htmlFor="school">School name:</label>
              <input
                type="text"
                id="school"
                name="school"
                value={formData.school}
                onChange={onChange}
                placeholder="Enter your school"
                required
              />

              <label htmlFor="study">Title of study:</label>
              <input
                type="text"
                id="study"
                name="study"
                value={formData.study}
                onChange={onChange}
                placeholder="Enter your title of study"
                required
              />

              <label htmlFor="study-date">Date of study:</label>
              <input
                type="date"
                id="study-date"
                name="studyDate"
                value={formData.studyDate}
                onChange={onChange}
                required
              />
            </div>

            <div className="experience">
              <h2>Practical Experience</h2>

              <label htmlFor="company">Company name:</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={onChange}
                placeholder="Enter company name"
                required
              />

              <label htmlFor="position">Position title:</label>
              <input
                type="text"
                id="position"
                name="position"
                value={formData.position}
                onChange={onChange}
                placeholder="Enter your position"
                required
              />

              <label htmlFor="responsibilities">Main responsibilities:</label>
              <input
                type="text"
                id="responsibilities"
                name="responsibilities"
                value={formData.responsibilities}
                onChange={onChange}
                placeholder="Describe your responsibilities"
                required
              />

              <label htmlFor="from">Date from:</label>
              <input
                type="date"
                id="from"
                name="from"
                value={formData.from}
                onChange={onChange}
                required
              />

              <label htmlFor="until">Date until:</label>
              <input
                type="date"
                id="until"
                name="until"
                value={formData.until}
                onChange={onChange}
                required
              />
            </div>

            <div className="form-buttons">
              <button className="submit-button" type="submit">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
