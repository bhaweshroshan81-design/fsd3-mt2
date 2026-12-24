const Registration = require("../models/Registration");
const Event = require("../models/Event");

exports.registerStudent = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }

    const eventExists = await Event.findById(eventId);
    if (!eventExists) {
      return res.status(404).json({ message: "Selected event does not exist" });
    }

    const alreadyRegistered = await Registration.findOne({
      rollNumber,
      eventId,
    });
    if (alreadyRegistered) {
      return res
        .status(400)
        .json({ message: "Student already registered for this event" });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
