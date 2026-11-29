const mongoose = require('mongoose');
const Leaves = require('../models/leaves');
const emp = require('../models/Employee');

exports.getLeaves = async (req, res, next) => {
    try {
        const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
        const filter = {};

        if (req.query.employeeId) {
            if (!mongoose.isValidObjectId(req.query.employeeId)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid employee id'
                });
            }
            filter.employeeId = req.query.employeeId;
        }

        const [leaves, total] = await Promise.all([
            Leaves.find(filter)
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit),
            Leaves.countDocuments(filter)
        ]);

        res.json({ total, page, pages: Math.ceil(total / limit), leaves });
    } catch (err) {
        next(err);
    }
};

exports.insertLeave = async (req, res) => {
    try {
        const {
            employeeId,
            leaveStartDt,
            leaveEndDt,
            reason,
            approvedId,
            approvedDt,
            createdBy
        } = req.body

        if (!employeeId || !leaveStartDt || !leaveEndDt) {
            return res.status(400).json({
                success: false,
                message: 'Emp Id, Start Dt , End Dt required'
            });
        }

        let user = await emp.findById(employeeId);
        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'user not found'
            });
        }

        if (user) {
            const leavDta = await Leaves.create({
                employeeId,
                leaveStartDt,
                leaveEndDt,
                reason,
                approvedId,
                approvedDt,
                createdBy
            })
    
        return res.status(200).json({
            success: true,
            message: 'Leave Inserted Succesfully',
            data: {
                employeeId: employeeId,
                user,
                leavDta
            }
        });
    }
    } catch (err) {
        console.log(err);
        return res.status(400).json({
            success: true,
            desc: err
        })
         
    }
}