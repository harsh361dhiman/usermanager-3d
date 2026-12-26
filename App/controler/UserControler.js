const { User } = require('../Models/User');

// 1. Create User API
let Createuser = async (req, res) => {
    try {
        let { UserName, UserEmail, poneNumber, message } = req.body;
        let Insertobj = { UserName, UserEmail, poneNumber, message };

        let Data = await User.create(Insertobj);
        if (!Data) {
            return res.status(400).json({
                status: false,
                message: "User Not Created"
            });
        }
        res.status(200).json({
            status: true,
            message: "User Created Successfully",
            data: Data
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Internal Error",
            error: error.message
        });
    }
};

// 2. View All Users API (Yeh naya add karein)
let ViewUser = async (req, res) => {
    try {
        let Data = await User.findAll(); // Database se saare users nikalne ke liye
        
        res.status(200).json({
            status: true,
            message: "Users Fetched Successfully",
            data: Data
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Internal Error",
            error: error.message
        });
    }
};
// 3. Delete User API (Yeh naya add karein)
let DeleteUser = async (req, res) => {
    try {
        let { id } = req.params; // URL se user ki ID nikalne ke liye

        let deletedCount = await User.destroy({
            where: { id: id }
        });

        if (deletedCount === 0) {
            return res.status(404).json({
                status: false,
                message: "User Not Found"
            });
        }

        res.status(200).json({
            status: true,
            message: "User Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Internal Error",
            error: error.message
        });
    }
};
// 4. Update User API (Yeh naya add karein)
let UpdateUser = async (req, res) => {
    try {
        let { id } = req.params; // URL se user ki ID nikalne ke liye
        let { UserName, UserEmail, poneNumber, message } = req.body; // Naya data jo update karna hai

        let [updatedCount] = await User.update(
            { UserName, UserEmail, poneNumber, message },
            { where: { id: id } }
        );

        if (updatedCount === 0) {
            return res.status(404).json({
                status: false,
                message: "User Not Found or No Changes Made"
            });
        }

        res.status(200).json({
            status: true,
            message: "User Updated Successfully"
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Internal Error",
            error: error.message
        });
    }
};

// 👇 Chaaron functions ko export karein
module.exports = { Createuser, ViewUser, DeleteUser, UpdateUser };


