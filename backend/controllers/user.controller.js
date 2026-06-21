import { User } from "../models/user.model.js";

export const createUser = async (req, res) => {
    const { name, email } = req.body;

    try {
        if (!name || !email) {
            return res.status(400).json({ error: "All fields required" });
        }

        const user = await User.create({ name, email });

        res.status(201).json({
            message: "User created",
            user
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error creating user" });
    }
};