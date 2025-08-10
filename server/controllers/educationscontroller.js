import Qualification from './models/educations.js';

export const getAllQualifications = async (req, res) => res.json(await Qualification.find());
export const getQualificationById = async (req, res) => res.json(await Qualification.findById(req.params.id));
export const createQualification = async (req, res) => res.json(await Qualification.create(req.body));
export const updateQualification = async (req, res) => res.json(await Qualification.findByIdAndUpdate(req.params.id, req.body, { new: true }));
export const deleteQualification = async (req, res) => res.json(await Qualification.findByIdAndDelete(req.params.id));
export const deleteAllQualifications = async (req, res) => res.json(await Qualification.deleteMany());
