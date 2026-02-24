const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('../models/Admin');

dotenv.config({ path: require('path').join(__dirname, '..', '.env') });

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for seeding...');

        const existingAdmin = await Admin.findOne({ username: 'admin' });

        if (existingAdmin) {
            console.log('Admin user already exists. Skipping seed.');
        } else {
            await Admin.create({
                username: 'admin',
                password: 'admin123',
                role: 'superadmin',
            });
            console.log('Default admin created — username: admin, password: admin123');
        }

        await mongoose.disconnect();
        console.log('Seed complete.');
        process.exit(0);
    } catch (error) {
        console.error('Seed error:', error.message);
        process.exit(1);
    }
};

seedAdmin();
