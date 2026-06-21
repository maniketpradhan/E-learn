import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS

const userId = "69f0becb654227b0f23637f6";

const Purchases = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // ✅ ADD THIS

  useEffect(() => {
    axios
      .get(`http://localhost:4001/api/v1/course/purchases/${userId}`)
      .then((res) => {
        setCourses(res.data.courseData || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1>Purchased Courses</h1>

      {loading ? (
        <p>Loading...</p>
      ) : courses.length === 0 ? (
        <p>No purchased courses</p>
      ) : (
        <div className="grid">
          {courses.map((course) => (
            <div
              className="card"
              key={course._id}
              style={{ cursor: "pointer" }} // 👈 makes it clickable
              onClick={() =>
                navigate(`/course/${course._id}`, {
                  state: { course }, // ✅ pass course data
                })
              }
            >
              <span className="price">₹{course.price}</span>

              <img src={course.image?.url} alt={course.title} />
              <h2>{course.title}</h2>
              <p>{course.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Purchases;