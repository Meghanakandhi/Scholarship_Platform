const express = require("express");

const router = express.Router();

const Scholarship =
require("../models/Scholarship");

router.post("/add", async (req, res) => {

    const scholarship =
        new Scholarship(req.body);

    await scholarship.save();

    res.json({
        message: "Scholarship Added"
    });
});

router.get("/all", async (req, res) => {

    const scholarships =
        await Scholarship.find();

    res.json(scholarships);
});

module.exports = router;