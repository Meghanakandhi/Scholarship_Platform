import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    educationLevel: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const saveProfile = () => {
    console.log(formData);

    localStorage.setItem(
      "profile",
      JSON.stringify(formData)
    );

    alert("Profile Saved Successfully!");

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">

      <div className="bg-white w-full max-w-lg rounded-3xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center mb-2">
          Complete Your Profile
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Select your education level to get scholarship recommendations
        </p>

        <div className="space-y-4">

          <input
            type="text"
            name="fullName"
            placeholder="Enter Full Name"
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl"
          />

          <select
            name="educationLevel"
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl"
          >
            <option value="">
              Select Education Level
            </option>

            <option value="Inter">
              Intermediate
            </option>

            <option value="Diploma">
              Diploma
            </option>

            <option value="BTech">
              B.Tech
            </option>

            <option value="Degree">
              Degree
            </option>

            <option value="PG">
              Post Graduation
            </option>

          </select>

        </div>

        <button
          onClick={saveProfile}
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Save Profile
        </button>

      </div>

    </div>
  );
}

export default Profile;