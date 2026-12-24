import Registration from "../models/Registration.js";
import Event from "../models/Event.js";

export const createRegistration = async (req, res) => {
    try {
        const { studentName, rollNumber, email, department, eventId } = req.body;

        if (!studentName || !rollNumber || !email || !department || !eventId) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        const existingRegistration = await Registration.findOne({
            rollNumber: rollNumber.trim(),
            eventId
        });

        if (existingRegistration) {
            return res.status(409).json({
                message: "Student already registered for this event"
            });
        }

        const registration = await Registration.create(req.body);

        res.status(201).json(registration);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Student already registered for this event"
            });
        }

        res.status(400).json({ message: error.message });
    }
};

export const getRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find().populate("eventId");

        res.status(200).json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};