import React from "react";
import { Heading } from "./HomeSections";
import GandhiImg from '../../assets/optimized/gandhi.jpg'
import JeyaImg from '../../assets/optimized/jeyalakshmi.jpg'
import KalaiImg from '../../assets/optimized/kalaiarasan.jpg'

const teamMembers = [
  {
    name: "Gandhi Krishnamoorthy",
    designation: "Lead Design Engineer",
    imgSrc: GandhiImg
  },
  {
    name: "Jeyalakshmi B",
    designation: "3D Modeller",
    imgSrc: JeyaImg
  },
  {
    name: "M. Kalaiarasan",
    designation: "Planning Engineer",
    imgSrc: KalaiImg
  }
];

const TeamMembers = () => {
  return (
    <div className="container my-5">
      <div className="sp-wrap py-0"><Heading eyebrow="Our people" title="Meet Our Team" /></div>
      <div className="row justify-content-center">
        {teamMembers.map((member, index) => (
          <div key={index} className="col-md-4 col-sm-6 team-member">
            <div className="team-card">
              <div className="team-img-container">
                <img src={member.imgSrc} alt={member.name} loading='lazy' width='600' height='600' className="team-img" />
              </div>
              <h3 className="team-name text-primary">{member.name}</h3>
              <p className="team-role">{member.designation}</p>
              {/* Shown only when a verified biography is added above */}
              {member.bio && <details><summary>About {member.name}</summary><p>{member.bio}</p></details>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamMembers;
