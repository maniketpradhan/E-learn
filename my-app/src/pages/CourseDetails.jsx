import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  const userId = "69f0becb654227b0f23637f6";

  useEffect(() => {
    axios.get(`http://localhost:4001/api/v1/course/${id}`)
      .then(res => setCourse(res.data.course));
  }, [id]);

  const buyCourse = async () => {
    try {
      await axios.post(
        `http://localhost:4001/api/v1/purchase/buy/${id}`,
        { userId }
      );
      alert("Course Purchased!");
    } catch (err) {
      console.log(err);
    }
  };

  if (!course) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>{course.title}</h1>
      <img src={course.image.url} width="300" />
      <p>{course.description}</p>
      <h3>₹{course.price}</h3>

      <button onClick={buyCourse}>Buy Course</button>
    </div>
  );
};

export default CourseDetails;