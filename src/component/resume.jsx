import './resume.css'
import ResumePDF from '../assets/resume.pdf'

function Resume() {
    return (
        <div className="resume-container">

            <h1>Resume</h1>

            <iframe
                src={ResumePDF}
                width="100%"
                height="700px"
                title="Resume"
                className="resume-frame"
            />

            <div className="resume-actions">
                <a href={ResumePDF} target="_blank" rel="noreferrer">
                    View Full Screen
                </a>

                <a href={ResumePDF} download>
                    Download Resume
                </a>
            </div>

        </div>
    );
}

export default Resume;