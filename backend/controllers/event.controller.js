import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export const createEvent = async (req, res) => {
    try {
        const event = await Event.create(req.body);
        res.status(201).json(event);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getEvents = async (req, res) => {
    try {
        const events = await Event.find();
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        await Registration.deleteMany({ eventId: req.params.id });

        res.status(200).json({
            message: "Event deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};