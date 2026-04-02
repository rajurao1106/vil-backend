import MapSetting from '../models/MapSetting.js';

// --- FAQ Logic ---
export const saveFAQs = async (req, res) => {
    try {
        // Pehle purane FAQs delete karke naye bulk insert karna safe rehta hai simple UI ke liye
        await FAQ.deleteMany({});
        const faqs = await MapSetting.insertMany(req.body.faqs); 
        res.status(200).json(faqs);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getFAQs = async (req, res) => {
    try {
        const faqs = await MapSetting.find().sort({ order: 1 });
        res.status(200).json(faqs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- Map Logic ---
export const saveMapSettings = async (req, res) => {
    try {
        const settings = await MapSetting.findOneAndUpdate({}, req.body, {
            new: true,
            upsert: true
        });
        res.status(200).json(settings);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};