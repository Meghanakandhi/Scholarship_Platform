import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function ApplyScholarship() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const scholarshipName =
    location.state?.scholarshipName || "";

  const [formData, setFormData] = useState({
    phone: "",
    gender: "",
    category: "",
    educationLevel: "",
    branch: "",
    year: "",
    cgpa: "",
    income: "",
    state: "",
    collegeName: ""
  });

  const [declaration, setDeclaration] =
    useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitApplication = async () => {

    if (
      !formData.phone ||
      !formData.gender ||
      !formData.category ||
      !formData.educationLevel ||
      !formData.branch ||
      !formData.year ||
      !formData.cgpa ||
      !formData.income ||
      !formData.state ||
      !formData.collegeName
    ) {
      alert("Please fill all mandatory fields (*)");
      return;
    }

    if (!declaration) {
      alert("Please accept the declaration");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/application/apply",
        {
          fullName: user?.name,
          email: user?.email,
          scholarshipName,
          ...formData
        }
      );

      alert(res.data.message);

      const currentApplied =
        Number(localStorage.getItem("appliedCount")) || 0;

      const currentPending =
        Number(localStorage.getItem("pendingCount")) || 0;

      localStorage.setItem(
        "appliedCount",
        currentApplied + 1
      );

      localStorage.setItem(
        "pendingCount",
        currentPending + 1
      );

      const applications =
        JSON.parse(
          localStorage.getItem("applications")
        ) || [];

      applications.push({
        scholarshipName,
        status: "Pending",
        appliedDate:
          new Date().toLocaleDateString()
      });

      localStorage.setItem(
        "applications",
        JSON.stringify(applications)
      );

      navigate("/dashboard");

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Application Submission Failed"
      );

    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-center mb-3">
          Scholarship Application
        </h1>

        <p className="text-center text-blue-600 text-lg mb-8">
          {scholarshipName}
        </p>

        <div className="grid md:grid-cols-2 gap-4">

          <div>
            <label className="block mb-1 font-medium">
              Full Name
            </label>

            <input
              value={user?.name || ""}
              disabled
              className="w-full border p-3 rounded-xl bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Email
            </label>

            <input
              value={user?.email || ""}
              disabled
              className="w-full border p-3 rounded-xl bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Phone Number
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="text"
              name="phone"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Gender
              <span className="text-red-500"> *</span>
            </label>

            <select
              name="gender"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Category
              <span className="text-red-500"> *</span>
            </label>

            <select
              name="category"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            >
              <option value="">Select Category</option>
              <option>General</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
              <option>EWS</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Education Level
              <span className="text-red-500"> *</span>
            </label>

            <select
              name="educationLevel"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            >
              <option value="">Select Education</option>
              <option>Inter</option>
              <option>Diploma</option>
              <option>BTech</option>
              <option>Degree</option>
              <option>PG</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Branch
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="text"
              name="branch"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Year of Study
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="text"
              name="year"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              CGPA
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="number"
              name="cgpa"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Family Income
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="number"
              name="income"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              State
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="text"
              name="state"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              College Name
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="text"
              name="collegeName"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>

        </div>

        <div className="mt-8">

          <h3 className="text-xl font-semibold mb-4">
            Upload Documents
          </h3>

          <div className="space-y-4">

            <div>
              <label className="block mb-2">
                Aadhaar Card
                <span className="text-red-500"> *</span>
              </label>

              <input type="file" className="w-full" />
            </div>

            <div>
              <label className="block mb-2">
                Income Certificate
                <span className="text-red-500"> *</span>
              </label>

              <input type="file" className="w-full" />
            </div>

            <div>
              <label className="block mb-2">
                Marks Memo
                <span className="text-red-500"> *</span>
              </label>

              <input type="file" className="w-full" />
            </div>

            <div>
              <label className="block mb-2">
                Passport Size Photo
                <span className="text-red-500"> *</span>
              </label>

              <input type="file" className="w-full" />
            </div>

          </div>

          <div className="mt-6 flex items-center gap-2">

            <input
              type="checkbox"
              checked={declaration}
              onChange={(e) =>
                setDeclaration(e.target.checked)
              }
            />

            <span>
              I confirm that all details provided are correct.
              <span className="text-red-500"> *</span>
            </span>

          </div>

          <button
            onClick={submitApplication}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700"
          >
            Submit Application
          </button>

        </div>

      </div>

    </div>
  );
}

export default ApplyScholarship;
