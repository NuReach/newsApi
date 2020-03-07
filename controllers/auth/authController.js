const _ = require('lodash');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const profileProvider = require('../../providers/profileProvider');
const userProvider = require('../../providers/userProvider');
const {
    JWT
} = require('../../core/constant');

exports.register = async (req, res) => {
    try {
        console.log('===> Calling auth register...');
        console.log('===> Body: ', req.body);

        const body = req.body;

        const profileRequest = {
            first_name: body.first_name,
            last_name: body.last_name,
            email: body.email,
            mobile: body.mobile
        };

        const newProfile = await profileProvider.create(profileRequest);

        const userRequest = {
            profile_id: newProfile._id,
            username: body.username,
            password: bcrypt.hashSync(body.password, 10)
        };

        const newUser = await userProvider.create(userRequest);

        res.success(_.merge(newProfile, newUser));
    } catch (error) {
        console.log('===> Register Error: ', error);
        res.fail(error);
    }
};

exports.login = async (req, res) => {
    try {
        console.log('===> Calling auth login...');
        console.log('===> Body: ', req.body);

        const {
            username,
            password
        } = req.body;

        //search for user
        const userInfo = await userProvider.findByUserName(_.upperCase(username));
        if (_.isEmpty(userInfo)) return res.error('', 'No user found.');

        //check password
        const comparedPass = bcrypt.compareSync(password, userInfo.password);
        if (!comparedPass)
            return res.error('', 'Username or password is no correct.', 401);

        //generate JWT Token
        const payload = {
            user_id: userInfo._id
        };

        const token = await jwt.sign(payload, JWT);

        //update user table
        userInfo.authtoken = token;
        await userInfo.save();

        return res.success('Login success.');
    } catch (error) {
        console.log('===> Login Error: ', error);
        res.fail(error);
    }
};