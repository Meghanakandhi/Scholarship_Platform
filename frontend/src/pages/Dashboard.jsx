import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const profile = JSON.parse(localStorage.getItem("profile"));

  const appliedCount =
    Number(localStorage.getItem("appliedCount")) || 0;

  const pendingCount =
    Number(localStorage.getItem("pendingCount")) || 0;

  const acceptedCount =
    Number(localStorage.getItem("acceptedCount")) || 0;

  const rejectedCount =
    Number(localStorage.getItem("rejectedCount")) || 0;

  const recommendedScholarships = {
    Inter: [
      "Central Sector Scholarship",
      "National Means Scholarship",
      "Pre-Matric Scholarship"
    ],

    Diploma: [
      "AICTE Diploma Scholarship",
      "Pragati Scholarship"
    ],

    BTech: [
      "AICTE Pragati Scholarship",
      "AICTE Saksham Scholarship",
      "Reliance Foundation Scholarship",
      "Central Sector Scholarship"
    ],

    Degree: [
      "Reliance Foundation Scholarship",
      "Merit Scholarship",
      "National Scholarship"
    ],

    PG: [
      "PG Indira Gandhi Scholarship",
      "UGC PG Scholarship",
      "Merit Cum Means Scholarship"
    ]
  };

  const educationBasedScholarships =
    recommendedScholarships[profile?.educationLevel] || [];

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-blue-600">
            Scholarship Discovery Portal
          </h1>

          <p className="text-gray-500">
            Welcome, {user?.name || profile?.fullName || "Student"}
          </p>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </nav>

      <div className="p-8">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h2>

          <p className="text-gray-500">
            Track your scholarship journey
          </p>

          <p className="text-blue-600 font-semibold mt-2">
            Education Level: {profile?.educationLevel}
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">

          <div className="bg-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-medium">
              Total Scholarships
            </h3>

            <p className="text-4xl font-bold mt-3">
              {educationBasedScholarships.length}
            </p>
          </div>

          <div className="bg-green-500 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-medium">
              Applied
            </h3>

            <p className="text-4xl font-bold mt-3">
              {appliedCount}
            </p>
          </div>

          <div className="bg-yellow-500 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-medium">
              Pending
            </h3>

            <p className="text-4xl font-bold mt-3">
              {pendingCount}
            </p>
          </div>

          <div className="bg-purple-500 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-medium">
              Accepted
            </h3>

            <p className="text-4xl font-bold mt-3">
              {acceptedCount}
            </p>
          </div>

          <div className="bg-red-500 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-medium">
              Rejected
            </h3>

            <p className="text-4xl font-bold mt-3">
              {rejectedCount}
            </p>
          </div>

        </div>

        {/* Recommended Scholarships */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
            Recommended Scholarships
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {educationBasedScholarships.map((scholarship, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
              >
                <h3 className="text-xl font-bold text-blue-600 mb-3">
                  {scholarship}
                </h3>

                <p className="mb-4 text-gray-600">
                  Recommended based on your selected education level.
                </p>

                <button
                  onClick={() =>
                    navigate("/apply", {
                      state: {
                        scholarshipName: scholarship
                      }
                    })
                  }
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Apply Now
                </button>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;