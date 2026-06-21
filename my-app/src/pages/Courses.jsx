import { useEffect, useState } from "react";
import axios from "axios";

const userId = "69f0becb654227b0f23637f6";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [purchasedIds, setPurchasedIds] = useState([]);
  const [loading, setLoading] = useState(true);

  // 📡 Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // ✅ Fetch courses
        const courseRes = await axios.get(
          "http://localhost:4001/api/v1/course/courses"
        );

        // ✅ Fetch purchases
        const purchaseRes = await axios.get(
          `http://localhost:4001/api/v1/course/purchases/${userId}`
        );

        setCourses(courseRes.data?.courses || []);

        const ids =
          purchaseRes.data?.purchased?.map((p) => p.courseId) || [];

        setPurchasedIds(ids);
      } catch (error) {
        console.log("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 💳 Buy course
  const buyCourse = async (courseId) => {
    try {
      await axios.post(
        `http://localhost:4001/api/v1/course/buy/${courseId}`,
        { userId }
      );

      alert("Course Purchased ✅");

      // update UI instantly
      setPurchasedIds((prev) => [...prev, courseId]);
    } catch (error) {
      console.log(error);
      alert("Purchase Failed ❌");
    }
  };

  return (
    <div className="container">
      <h1>All Courses</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid">
          {courses.map((course) => {
            const isPurchased = purchasedIds.includes(course._id);

            return (
              <div className="card" key={course._id}>
                <span className="price">₹{course.price}</span>

                <img src={course.image?.url} alt={course.title} />

                <h2>{course.title}</h2>
                <p>{course.description}</p>

                <button
                  onClick={() => buyCourse(course._id)}
                  disabled={isPurchased}
                >
                  {isPurchased ? "Purchased" : "Buy Course"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Courses;