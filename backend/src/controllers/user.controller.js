import { compare } from 'bcrypt';
import { User } from '../models/user.model.js';


export const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        //Basic validation
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        //check if user already exists
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // create user
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password
        });

        return res.status(201).json({ message: 'User created successfully', user: { id: user._id, email: user.email, username: user.username } });


    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}




export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }

        // 2. Compare password
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }

        // 3. Generate token
        const token = user.generateToken();

        res.status(200).json({
            message: "Login successful",
            token,
            user,
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const logoutUser = async (req, res) => {
    try {

        const { email } = req.body

        const user = await User.findOne({
            email
        });

        if (!user) return res.status(404).json({
            message: "User not found"
        });
        res.status(200).json({
            message: "Logout successful"
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error", error
        })

    }
}