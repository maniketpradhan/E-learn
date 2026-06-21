import { useNavigate } from "react-router-dom";

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  return (
    <div style={{
      border: "1px solid black",
      padding: "10px",
      width: "200px",
      cursor: "pointer"
    }}
      onClick={() => navigate(`/course/${course._id}`)}
    >
      <img src={course.image.url} width="100%" />
      <h3>{course.title}</h3>
      <p>₹{course.price}</p>
    </div>
  );
};

export default CourseCard;