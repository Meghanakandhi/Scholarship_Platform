const express = require("express");
const Application = require("../models/Application");
const nodemailer = require("nodemailer");

const router = express.Router();

router.post("/apply", async (req, res) => {
  try {

    await Application.create({
      ...req.body,
      status: "Pending"
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: req.body.email,

      subject: "Scholarship Application Submitted",

      html: `
        <h2>Hello ${req.body.fullName}</h2>

        <p>
          Your application for
          <b>${req.body.scholarshipName}</b>
          has been submitted successfully.
        </p>

        <p>
          Application Status:
          <b> Pending </b>
        </p>

        <p>
          College Name:
          ${req.body.collegeName}
        </p>

        <p>
          Phone Number:
          ${req.body.phone}
        </p>

        <p>
          Education Level:
          ${req.body.educationLevel}
        </p>

        <br/>

        <p>
          Thank you for using Scholarship Discovery Portal.
        </p>

        <p>
          We will notify you regarding further updates.
        </p>
      `
    });

    res.status(200).json({
      success: true,
      message:
        "Application Submitted Successfully. Confirmation Email Sent."
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});

module.exports = router;