import jwt from "jsonwebtoken"
import mongoose from "mongoose"

export const dbConnection = async () => {
    try {
        const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/taskzen"

        await mongoose.connect(uri, {
            // use the new URL parser and unified topology are default in mongoose v6+
        })

        console.log(`DB connection established (${uri})`)
    } catch (error) {
        console.log("DB Error: " + error)
    }
}

export const createJWT = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: "1d",
    })

    // Change sameSite from strict to none when you deploy your app
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        sameSite: "strict", //prevent CSRF attack
        maxAge: 1 * 24 * 60 * 60 * 1000, //1 day
    })
}
