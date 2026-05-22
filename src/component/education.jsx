import './education.css'

function Education() {

    const educationDetails = [
        {
            college: "CDAC ACTS-Pune",
            branch: "PGDAC",
        },
        {
            college: "Sanjivani College of Engineering, Kopargaon",
            branch: "Computer Engineering"
        },
        {
            college: "Karmaveer Bhaurao Patil Vidyaniketan Ashvi kd",
            branch: "HSC"
        },
        {
            college: "Karmaveer Bhaurao Patil Vidyaniketan Ashvi kd",
            branch: "SSC"
        },
    ]

    return (
        <div className="education-container">

            <h1 className="education-title">Education</h1>

            {
                educationDetails.map((item, index) => (
                    <div key={index} className="education-card">

                        <h2>{item.college}</h2>

                        <p>{item.branch}</p>

                    </div>
                ))
            }

        </div>
    )
}

export default Education;