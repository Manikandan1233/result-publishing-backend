const students = require("../data/students");

// This function handles result checking
const getResult = (req, res) => {

  const { regNo, dob } = req.params;

  const student = students.find(
    (s) => s.regNo === regNo && s.dob === dob
  );

  if (student) {
    res.json(student);
  } else {
    res.status(404).json({ message: "Result Not Found" });
  }

};

module.exports = { getResult };