import Project from '../models/projects.js';

export const getAllProjects = async (req, res) => res.json(await Project.find());
export const getProjectById = async (req, res) => res.json(await Project.findById(req.params.id));
export const createProject = async (req, res) => res.json(await Project.create(req.body));
export const updateProject = async (req, res) => res.json(await Project.findByIdAndUpdate(req.params.id, req.body, { new: true }));
export const deleteProject = async (req, res) => res.json(await Project.findByIdAndDelete(req.params.id));
export const deleteAllProjects = async (req, res) => res.json(await Project.deleteMany());
