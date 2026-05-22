import './skill.css'

function skill() {
    const programming = ["Java", "C", "C++", "C#"];
    const framework = ["Springboot"];
    const frontend = ["HTML", "CSS", "JS", "ReactJs"];
    const versionControl = ["Git&Github"];
    const ide = ["VScode", "Eclipse", "Postman"]
    return (
        <div className="skill-container">

            <h1 className="skill-title">My Skills</h1>
            <table>
                <tr>
                    <th>Programming Languages</th>
                    <td>
                        {
                            programming.map((item, index) => (
                                <span key={index}>
                                    {item}
                                </span>
                            ))
                        }
                    </td>
                </tr>
                <tr>
                    <th>Framework</th>
                    <td>
                        {
                            framework.map((item, index) => (
                                <span key={index}>
                                    {item}
                                </span>
                            ))
                        }
                    </td>
                </tr>
                <tr>
                    <th>Frontend technology</th>
                    <td>
                        {
                            frontend.map((item, index) => (
                                <span key={index}>
                                    {item}
                                </span>
                            ))
                        }
                    </td>
                </tr>
                <tr>
                    <th>Version Control</th>
                    <td>
                        {
                            versionControl.map((item, index) => (
                                <span key={index}>
                                    {item}
                                </span>
                            ))
                        }
                    </td>
                </tr>
                <tr>
                    <th>IDE</th>
                    <td>
                        {
                            ide.map((item, index) => (
                                <span key={index}>
                                    {item}
                                </span>
                            ))
                        }
                    </td>
                </tr>
            </table>

        </div>
    )
}

export default skill;