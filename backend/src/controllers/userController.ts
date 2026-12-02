import { Request, Response } from "express";
import User from "../models/User";

export const getUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.params.id;

        const user = await User.findById(userId).select('-passwordHash').populate('wishList').exec();

        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }

        res.status(200).json({
            _id: user._id,
            username: user.username,
            wishCount: user.wishList.length,
            wishList: user.wishList,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
}