import { useLocation } from "react-router-dom";
import { videoMap } from "../data/videoMap";

function CourseDetail() {
  const { state } = useLocation();
  const course = state?.course;

  if (!course) return <h2>No course selected</h2>;

  const videoUrl = videoMap[course._id];

  return (
    <div style={{ padding: "20px" }}>
      <h2>{course.title}</h2>

      {videoUrl ? (
        <iframe
          width="100%"
          height="400"
          src={videoUrl}
          title="Course Video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      ) : (
        <p>No video available</p>
      )}
    </div>
  );
}

export default CourseDetail;