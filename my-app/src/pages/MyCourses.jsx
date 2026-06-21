import { useEffect, useState } from "react";
import axios from "axios";

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const userId = "PUT_YOUR_USER_ID_HERE";

  useEffect(() => {
    axios.get(`http://localhost:4001/api/v1/purchase/${userId}`)
      .then(res => setCourses(res.data.courses))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>My Courses</h1>

      {courses.map(course => (
        <div key={course._id}>
          <h3>{course.title}</h3>
          <img src={course.image.url} width="200" />
        </div>
      ))}
    </div>
  );
};

export default MyCourses;